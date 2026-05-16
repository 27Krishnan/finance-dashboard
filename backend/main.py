from fastapi import FastAPI, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import requests
import httpx
import asyncio
from dotenv import load_dotenv
from auth import get_gmail_service
from gmail_agent import GmailAgent
from pdf_handler import PDFHandler
from ai_engine import AIEngine
from security import SecurityHandler
from models import Base, DBStockHolding, DBMutualFundHolding, DBGoldHolding, DBTransaction, DBExpense, DBPasswordRequest, PasswordHintRequest
from datetime import datetime
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import json
import time

load_dotenv()

# DB Setup
DB_URL = os.getenv("DATABASE_URL", "sqlite:///./finance.db")
if DB_URL.startswith("postgres://"):
    DB_URL = DB_URL.replace("postgres://", "postgresql://", 1)

engine = create_engine(DB_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Retry logic for database connection (Docker DNS handling)
def init_db():
    max_retries = 10
    for i in range(max_retries):
        try:
            print(f"Connecting to database (attempt {i+1}/{max_retries})...")
            Base.metadata.create_all(bind=engine)
            print("Database connected and tables created!")
            return
        except Exception as e:
            if i == max_retries - 1:
                print(f"Failed to connect to database after {max_retries} attempts.")
                raise e
            print(f"Database not ready or DNS not resolved yet. Waiting 3s... ({str(e)})")
            time.sleep(3)

init_db()

app = FastAPI(title="AI Financial OS Backend")
security = SecurityHandler()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Shared state
agent_status = {"status": "idle", "message": "Ready to sync", "last_sync": None}

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(poll_telegram_updates())

async def poll_telegram_updates():
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    if not token: return
    
    last_update_id = 0
    async with httpx.AsyncClient() as client:
        while True:
            try:
                url = f"https://api.telegram.org/bot{token}/getUpdates"
                params = {"offset": last_update_id + 1, "timeout": 20}
                response = await client.get(url, params=params, timeout=30)
                data = response.json()
                
                if data.get("ok"):
                    for update in data.get("result", []):
                        last_update_id = update["update_id"]
                        message = update.get("message")
                        if message and message.get("text"):
                            text = message["text"]
                            db = SessionLocal()
                            pending = db.query(DBPasswordRequest).filter(DBPasswordRequest.status == "PENDING").all()
                            if pending:
                                for req in pending:
                                    req.hint = text
                                db.commit()
                                send_telegram_alert(f"✅ Hint received. Retrying sync...")
                                asyncio.create_task(run_agent_flow())
                            db.close()
            except Exception:
                pass
            await asyncio.sleep(10)

def send_telegram_alert(message):
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    chat_id = os.getenv("TELEGRAM_CHAT_ID")
    if token and chat_id:
        try:
            url = f"https://api.telegram.org/bot{token}/sendMessage"
            requests.post(url, json={"chat_id": chat_id, "text": message}, timeout=5)
        except Exception as e:
            print(f"Telegram Error: {e}")

@app.get("/status")
async def get_status():
    return agent_status

@app.post("/sync")
async def trigger_sync(background_tasks: BackgroundTasks):
    if agent_status["status"] == "running":
        return {"message": "Sync already in progress"}
    background_tasks.add_task(run_agent_flow)
    return {"message": "Sync started"}

@app.get("/data")
async def get_data():
    db = SessionLocal()
    try:
        stocks = db.query(DBStockHolding).all()
        mf = db.query(DBMutualFundHolding).all()
        gold = db.query(DBGoldHolding).all()
        transactions = db.query(DBTransaction).order_by(DBTransaction.date.desc()).limit(20).all()
        expenses = db.query(DBExpense).order_by(DBExpense.date.desc()).limit(20).all()
        
        return {
            "stocks": [s.__dict__ for s in stocks],
            "mutual_funds": [m.__dict__ for m in mf],
            "gold": [g.__dict__ for g in gold],
            "transactions": [t.__dict__ for t in transactions],
            "expenses": [e.__dict__ for e in expenses]
        }
    finally:
        db.close()

def update_db_state(data):
    db = SessionLocal()
    try:
        # Stocks
        for s in data.get('stocks', []):
            existing = db.query(DBStockHolding).filter(DBStockHolding.instrument == s['instrument']).first()
            if existing:
                existing.quantity = s['quantity']
                existing.avg_price = s['avg_price']
                existing.broker = s.get('broker', existing.broker)
            else:
                db.add(DBStockHolding(**s))

        # Mutual Funds
        for m in data.get('mutual_funds', []):
            existing = db.query(DBMutualFundHolding).filter(DBMutualFundHolding.scheme_name == m['scheme_name']).first()
            if existing:
                existing.units = m['units']
                existing.nav = m['nav']
                existing.current_value = m['current_value']
            else:
                db.add(DBMutualFundHolding(**m))

        # Gold
        for g in data.get('gold', []):
            existing = db.query(DBGoldHolding).filter(DBGoldHolding.type == g['type']).first()
            if existing:
                existing.quantity = g['quantity']
                existing.current_value = g['current_value']
            else:
                db.add(DBGoldHolding(**g))

        # Transactions
        for t in data.get('transactions', []):
            try:
                date_val = datetime.fromisoformat(t['date']) if isinstance(t['date'], str) else t['date']
            except:
                date_val = datetime.now()
            
            exists = db.query(DBTransaction).filter(
                DBTransaction.date == date_val,
                DBTransaction.instrument == t['instrument'],
                DBTransaction.action == t['action']
            ).first()
            if not exists:
                t['date'] = date_val
                db.add(DBTransaction(**t))

        # Expenses
        for e in data.get('expenses', []):
            try:
                date_val = datetime.fromisoformat(e['date']) if isinstance(e['date'], str) else e['date']
            except:
                date_val = datetime.now()
            e['date'] = date_val
            db.add(DBExpense(**e))

        db.commit()
    except Exception as e:
        print(f"DB Error: {e}")
        db.rollback()
    finally:
        db.close()

async def run_agent_flow():
    global agent_status
    agent_status["status"] = "running"
    agent_status["message"] = "Connecting to Gmail..."
    
    try:
        service = get_gmail_service()
        agent = GmailAgent(service)
        pdf_handler = PDFHandler()
        ai_engine = AIEngine(os.getenv("GEMINI_API_KEY"))
        
        messages = agent.search_finance_emails()
        all_content = ""
        
        for msg in messages[:10]:
            msg_id = msg['id']
            summary = agent.get_message_summary(msg_id)
            agent_status["message"] = f"Scanning: {summary['subject']}"
            
            attachments = agent.download_attachments(msg_id)
            for file_info in attachments:
                file_path = file_info['path']
                if agent.detect_file_type(file_path) == 'pdf' and pdf_handler.is_encrypted(file_path):
                    db = SessionLocal()
                    req = db.query(DBPasswordRequest).filter(DBPasswordRequest.filename == file_info['filename']).first()
                    patterns = ["123456", "password"]
                    if req and req.hint:
                        patterns.insert(0, req.hint)
                    
                    decrypted = pdf_handler.try_passwords(file_path, patterns)
                    if decrypted:
                        file_info['path'] = decrypted
                        if req: req.status = "RESOLVED"
                    else:
                        if not req:
                            db.add(DBPasswordRequest(filename=file_info['filename'], msg_id=msg_id, status="PENDING"))
                        send_telegram_alert(f"🔓 Password required for: {file_info['filename']}\nReply with password.")
                        db.commit()
                        db.close()
                        continue
                    db.commit()
                    db.close()

                content = agent.attempt_extraction(file_info, pdf_handler)
                if content:
                    all_content += security.decrypt(security.encrypt(content)) + "\n\n"

        if all_content:
            agent_status["message"] = "AI Analysis in progress..."
            data = ai_engine.parse_financial_data(all_content)
            update_db_state(data)
            
        agent_status["status"] = "idle"
        agent_status["message"] = "Sync Complete"
        agent_status["last_sync"] = datetime.now()
    except Exception as e:
        agent_status["status"] = "error"
        agent_status["message"] = f"Error: {str(e)}"

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=os.getenv("HOST", "0.0.0.0"), port=int(os.getenv("PORT", 8080)))

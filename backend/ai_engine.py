import google.generativeai as genai
import os
from dotenv import load_dotenv
import json

load_dotenv()

class AIEngine:
    def __init__(self, api_key: str):
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-1.5-flash')

    def parse_financial_data(self, content: str):
        prompt = f"""
        Act as a highly sophisticated financial data extraction engine. 
        Your goal is to parse the provided text and extract ALL financial entities into a unified JSON structure.
        
        The text may contain:
        1. Broker Contract Notes (Zerodha, Angel One, Fyers, ICICI)
        2. Consolidated Account Statements (CAS)
        3. Mutual Fund Statements
        4. Bank Statements (showing expenses)
        5. Gold purchase receipts (Digital Gold, SGB)
        
        Output Schema (Strict JSON):
        {{
            "stocks": [{{ "broker": str, "instrument": str, "quantity": float, "avg_price": float }}],
            "mutual_funds": [{{ "amc": str, "scheme_name": str, "units": float, "nav": float, "current_value": float }}],
            "gold": [{{ "type": "Digital"|"SGB"|"ETF", "quantity": float, "avg_price": float, "current_value": float }}],
            "transactions": [{{ "date": "YYYY-MM-DD", "asset_class": "Equity"|"MF"|"Gold", "instrument": str, "action": "BUY"|"SELL", "quantity": float, "price": float, "amount": float, "broker": str }}],
            "expenses": [{{ "date": "YYYY-MM-DD", "category": str, "merchant": str, "amount": float, "description": str }}]
        }}
        
        Extraction Logic:
        - If 'Contract Note' is detected, map to 'stocks' and 'transactions'.
        - If 'CAS' or 'Statement' is detected, map to 'stocks' and 'mutual_funds'.
        - If 'Digital Gold' or 'SGB' is detected, map to 'gold'.
        - If bank transactions are detected, map to 'expenses'.
        - Use common sense for expense categories (Food, Travel, Utilities, etc.).
        - If no data is found for a category, return an empty list [].
        
        Content:
        {content}
        """
        
        response = self.model.generate_content(prompt)
        try:
            text = response.text
            if "```json" in text:
                text = text.split("```json")[1].split("```")[0].strip()
            elif "```" in text:
                text = text.split("```")[1].split("```")[0].strip()
            
            return json.loads(text)
        except Exception as e:
            print(f"Error parsing AI response: {e}")
            return {"stocks": [], "mutual_funds": [], "gold": [], "transactions": [], "expenses": []}

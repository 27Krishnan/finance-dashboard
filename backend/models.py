from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime as SQLDateTime, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship

Base = declarative_base()

class DBUser(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True)
    google_token = Column(String)

class DBStockHolding(Base):
    __tablename__ = 'stock_holdings'
    id = Column(Integer, primary_key=True)
    broker = Column(String) # Zerodha, Angel One, etc.
    instrument = Column(String)
    quantity = Column(Float)
    avg_price = Column(Float)
    last_updated = Column(SQLDateTime, default=datetime.utcnow)

class DBMutualFundHolding(Base):
    __tablename__ = 'mf_holdings'
    id = Column(Integer, primary_key=True)
    amc = Column(String)
    scheme_name = Column(String)
    units = Column(Float)
    nav = Column(Float)
    current_value = Column(Float)
    last_updated = Column(SQLDateTime, default=datetime.utcnow)

class DBGoldHolding(Base):
    __tablename__ = 'gold_holdings'
    id = Column(Integer, primary_key=True)
    type = Column(String) # Digital, SGB, ETF
    quantity = Column(Float)
    avg_price = Column(Float)
    current_value = Column(Float)
    last_updated = Column(SQLDateTime, default=datetime.utcnow)

class DBTransaction(Base):
    __tablename__ = 'transactions'
    id = Column(Integer, primary_key=True)
    date = Column(SQLDateTime)
    asset_class = Column(String) # Equity, MF, Gold
    instrument = Column(String)
    action = Column(String) # BUY/SELL
    quantity = Column(Float)
    price = Column(Float)
    amount = Column(Float)
    broker = Column(String)

class DBExpense(Base):
    __tablename__ = 'expenses'
    id = Column(Integer, primary_key=True)
    date = Column(SQLDateTime)
    category = Column(String)
    merchant = Column(String)
    amount = Column(Float)
    description = Column(String)

class DBPasswordRequest(Base):
    __tablename__ = 'password_requests'
    id = Column(Integer, primary_key=True)
    filename = Column(String)
    msg_id = Column(String)
    status = Column(String) # PENDING, RESOLVED
    hint = Column(String)
    created_at = Column(SQLDateTime, default=datetime.utcnow)

# Pydantic Models for API
class PasswordHintRequest(BaseModel):
    filename: str
    hint: Optional[str] = None

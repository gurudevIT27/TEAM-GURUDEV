from pydantic import BaseModel
from datetime import date

class LoginRequest(BaseModel):
    email: str
    password: str

class TransactionOut(BaseModel):
    id: int
    description: str
    amount: float
    type: str
    date: date

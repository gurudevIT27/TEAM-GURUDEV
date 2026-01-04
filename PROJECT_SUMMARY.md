# BYTE-CODING: Compliance Copilot Dashboard
## Project Summary & MongoDB Integration

---

## 📋 Project Overview

**BYTE-CODING** is a comprehensive financial compliance and tax management platform that combines:
- **Frontend**: React + TypeScript (Vite) with shadcn/ui components
- **Backend**: Django REST Framework with MongoDB persistence
- **AI/ML**: Risk prediction using scikit-learn
- **Data**: Real transaction datasets from Excel files

### Key Features
✅ User authentication with JWT tokens  
✅ Dashboard with financial summaries  
✅ Transaction tracking and analytics  
✅ Tax calculation and pending amount tracking  
✅ Risk prediction for compliance violations  
✅ Compliance calendar with deadlines  
✅ AI Copilot for financial questions  
✅ Report generation  

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         React Frontend (Port 5173)           │
│  - Dashboard                                 │
│  - Transactions                              │
│  - Reports                                   │
│  - Risk Analysis                             │
│  - Compliance Calendar                       │
│  - AI Copilot                                │
└────────────┬────────────────────────────────┘
             │ HTTP/REST (Port 8000)
             ▼
┌─────────────────────────────────────────────┐
│    Django REST Framework Backend             │
│  - /api/auth/login                          │
│  - /api/dashboard/summary                   │
│  - /api/transactions/                       │
│  - /api/tax-status/                         │
│  - /api/analytics                           │
│  - /api/calendar/                           │
│  - /api/ask (Copilot)                       │
│  - /api/reports/                            │
│  - /api/ml/risk-prediction                  │
└────────────┬────────────────────────────────┘
             │
     ┌───────┴────────┐
     ▼                ▼
┌──────────────┐  ┌──────────────────┐
│   MongoDB    │  │  Excel Datasets  │
│  Collections │  │  (150 entries)   │
│              │  │                  │
│ - users      │  │ - Transactions   │
│ - transactions
│ - tax_statuses
│ - alerts     │  │ - Invoices       │
│              │  │ - Bank Stmts     │
└──────────────┘  └──────────────────┘
```

---

## 🗄️ MongoDB Data Model

### users Collection
```json
{
  "_id": ObjectId,
  "email": "john@example.com",
  "password_hash": "testpass123",
  "first_name": "John",
  "last_name": "Doe",
  "status": "active",
  "created_at": ISODate,
  "last_login": ISODate
}
```

### transactions Collection
```json
{
  "_id": ObjectId,
  "user_email": "john@example.com",
  "transaction_id": "TXN123456",
  "description": "Client Invoice",
  "amount": 5000,
  "transaction_type": "income",
  "status": "completed",
  "risk_level": "low",
  "date": ISODate
}
```

### tax_statuses Collection
```json
{
  "_id": ObjectId,
  "user_email": "john@example.com",
  "tax_year": 2024,
  "total_income": 250000,
  "total_expense": 50000,
  "tax_due": 25000,
  "tax_paid": 10000,
  "tax_pending": 15000,        ← TAX PENDING
  "status": "pending",
  "filing_deadline": ISODate,
  "last_updated": ISODate
}
```

### compliance_alerts Collection
```json
{
  "_id": ObjectId,
  "user_email": "john@example.com",
  "alert_type": "high_risk",
  "message": "High risk transactions",
  "severity": "high",
  "status": "open",
  "created_at": ISODate
}
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB (local or Docker)
- Git

### Installation

**1. Clone Repository**
```bash
cd c:\Users\Gurudev\Downloads\BYTE-CODING
```

**2. Install Backend Dependencies**
```bash
cd backend
pip install -r requirements.txt
```

**3. Install Frontend Dependencies**
```bash
cd Frontend/insightful-copilot-dashboard-main
npm install
```

### Running the Application

**Terminal 1 - Start MongoDB:**
```bash
# Option A: Local MongoDB
mongod

# Option B: Docker
docker run -d -p 27017:27017 mongo
```

**Terminal 2 - Seed Database & Start Django:**
```bash
cd backend/django_project
python setup_mongodb.py     # Seeds data from Excel
python manage.py runserver  # Starts on http://127.0.0.1:8000
```

**Terminal 3 - Start React:**
```bash
cd Frontend/insightful-copilot-dashboard-main
npm run dev  # Starts on http://localhost:5173
```

**Login:**
- Email: `john@example.com`
- Password: `testpass123`

---

## 📁 Project Structure

```
BYTE-CODING/
├── backend/
│   ├── requirements.txt           # Python dependencies
│   ├── auth.py                    # JWT token generation
│   ├── database.py                # SQLAlchemy setup (legacy)
│   ├── models.py                  # Original models
│   ├── ml/
│   │   ├── predict_risk.py        # ML risk prediction
│   │   ├── train_risk_model.py    # Model training
│   │   └── feature_engineering.py # Feature extraction
│   ├── data/
│   │   ├── Transaction_Dataset_150.xlsx
│   │   ├── Risk_History_Dataset_150.xlsx
│   │   ├── compliance_calendar_150_entries.xlsx
│   │   ├── Invoice_Data_150_Entries.xlsx
│   │   └── bank_statement_dataset_150.xlsx
│   │
│   └── django_project/            # Django app root
│       ├── manage.py
│       ├── setup_mongodb.py       # ← RUN THIS to seed data
│       ├── MONGODB_SETUP.md
│       │
│       ├── django_project/
│       │   ├── settings.py        # Django + MongoDB config
│       │   ├── urls.py
│       │   ├── asgi.py
│       │   └── wsgi.py
│       │
│       └── api/                   # API app
│           ├── views.py           # API endpoints
│           ├── urls.py            # URL routing
│           ├── mongo_models.py    # MongoDB schemas
│           ├── seed_mongodb.py    # Seeding logic
│           └── data_loader.py     # Excel parsing
│
└── Frontend/
    └── insightful-copilot-dashboard-main/
        ├── package.json
        ├── vite.config.ts
        ├── src/
        │   ├── App.tsx
        │   ├── main.tsx
        │   ├── pages/
        │   │   ├── Auth.tsx
        │   │   ├── Dashboard.tsx   # Shows tax summary
        │   │   ├── Transactions.tsx
        │   │   ├── RiskAnalysis.tsx
        │   │   ├── Reports.tsx
        │   │   ├── ComplianceCalendar.tsx
        │   │   └── AICopilot.tsx
        │   ├── components/
        │   │   ├── layout/
        │   │   └── ui/
        │   ├── services/
        │   │   └── api.js          # API_BASE centralized
        │   └── hooks/
        └── public/
```

---

## 🔌 API Endpoints

| Method | Endpoint | Purpose | Parameters |
|--------|----------|---------|-----------|
| POST | `/api/auth/login` | User login | email, password |
| GET | `/api/dashboard/summary` | Financial summary + **tax_pending** | email (optional) |
| GET | `/api/transactions/` | User transactions | email (optional) |
| GET | `/api/tax-status/` | Tax details + **tax_pending** | email |
| GET | `/api/analytics` | Income/expense trends | - |
| GET | `/api/calendar/` | Compliance calendar | - |
| POST | `/api/ask` | Copilot Q&A | question, features |
| POST | `/api/ml/risk-prediction` | Risk assessment | features |
| GET | `/api/reports/` | Report list | - |
| POST | `/api/reports/generate` | Generate report | type |

---

## 💾 Data Persistence

### What's Stored in MongoDB

| Entity | Fields | Use Case |
|--------|--------|----------|
| **User Login** | email, password, status, last_login | Authentication, session tracking |
| **Transactions** | amount, type, date, risk_level | Transaction history, analytics |
| **Tax Status** | tax_due, tax_paid, **tax_pending**, deadline | Tax calculations, filing status |
| **Alerts** | alert_type, severity, message | Notifications, risk warnings |

### Data Seeding

Run this once to load test data:
```bash
cd backend/django_project
python setup_mongodb.py
```

This creates:
- 2 demo users (john@example.com, jane@example.com)
- 150 transactions per user (from Excel)
- Tax calculations (10% of income = tax_due)
- Sample compliance alerts

---

## 🔐 Authentication

**Frontend:**
```javascript
// Login response stored in localStorage
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "user": {
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe"
  }
}
```

**Backend:**
- Validates JWT token (from `auth.create_token()`)
- MongoDB user lookup on login
- JWT refresh not yet implemented (for production)

---

## 📊 Dashboard Data Flow

```
React Dashboard.tsx
     │
     ├─ GET /api/dashboard/summary?email=john@example.com
     │  └─ Django DashboardSummary view
     │     ├─ Reads TaxStatus from MongoDB
     │     │  └─ Returns: tax_pending, tax_due, tax_paid
     │     └─ Reads summary from Excel (fallback)
     │
     └─ Display:
        ├─ Total Income
        ├─ Total Expense
        ├─ Tax Due
        ├─ Tax Pending ← FROM MONGODB
        └─ Compliance Score
```

---

## 🛠️ Tech Stack

### Backend
- **Django 4.x** - Web framework
- **Django REST Framework** - API toolkit
- **mongoengine** - MongoDB ODM
- **scikit-learn** - ML models
- **pandas** - Data processing
- **openpyxl** - Excel reading
- **passlib** - Password hashing (optional)
- **python-jose** - JWT tokens

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **shadcn/ui** - Component library
- **Axios** - HTTP client

### Database
- **MongoDB** - Document database
- **mongoengine** - ODM

### DevOps
- **Python 3.10+**
- **Node.js 16+**
- **pip** - Python package manager
- **npm** - Node package manager
- **Docker** - Container (optional for MongoDB)

---

## 📝 File Modifications Summary

### Django Backend

| File | Changes |
|------|---------|
| `settings.py` | Added MongoDB connection, CORS config |
| `api/views.py` | Updated AuthLogin, DashboardSummary, TransactionsList; added TaxStatusView |
| `api/urls.py` | Added `/tax-status/` route |
| `api/mongo_models.py` | Created User, Transaction, TaxStatus, ComplianceAlert |
| `api/seed_mongodb.py` | Seeds users, transactions, tax, alerts |
| `requirements.txt` | Added mongoengine, pymongo, openpyxl, pandas |

### Frontend

| File | Changes |
|------|---------|
| `services/api.js` | Centralized API_BASE |
| `pages/Dashboard.tsx` | Displays data from `/api/dashboard/summary` |
| `pages/Transactions.tsx` | Fetches from `/api/transactions/` |
| `pages/Reports.tsx` | Integrated `/api/reports/` endpoints |

---

## 🧪 Testing

### Manual API Testing

**Login:**
```bash
curl -X POST http://127.0.0.1:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"testpass123"}'
```

**Get Dashboard Summary:**
```bash
curl http://127.0.0.1:8000/api/dashboard/summary?email=john@example.com
```

**Get Tax Status:**
```bash
curl http://127.0.0.1:8000/api/tax-status/?email=john@example.com
```

**Get Transactions:**
```bash
curl http://127.0.0.1:8000/api/transactions/?email=john@example.com
```

### MongoDB Verification

```bash
mongosh
> use compliance_copilot
> db.users.find()
> db.tax_statuses.find()
> db.transactions.countDocuments()
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection refused | Start mongod or Docker container |
| "Module not found" errors | Run `pip install -r requirements.txt` |
| CORS errors in React | CORS_ALLOW_ALL_ORIGINS=True in settings.py |
| No data in dashboard | Run `python setup_mongodb.py` |
| Login fails | Check password: `testpass123` |
| Excel data not loading | Verify files exist in `backend/data/` |

---

## 🚦 Next Steps for Enhancement

### Frontend
- [ ] Pass logged-in email to all API calls
- [ ] Display tax_pending on Dashboard card
- [ ] Show filing_deadline countdown
- [ ] Filter transactions by user email
- [ ] Add user profile page

### Backend
- [ ] Implement bcrypt password hashing
- [ ] Add JWT token refresh mechanism
- [ ] Create MongoDB indexes for performance
- [ ] Add input validation with Pydantic
- [ ] Implement rate limiting

### Database
- [ ] Backup/restore scripts
- [ ] Data migration procedures
- [ ] MongoDB Atlas integration
- [ ] Automated backups

### ML/Analytics
- [ ] Improve risk prediction model
- [ ] Add transaction classification
- [ ] Create compliance recommendations
- [ ] Generate audit reports

---

## 📞 Support

For issues or questions:
1. Check `MONGODB_SETUP.md` for detailed MongoDB guide
2. Review `QUICKSTART_MONGODB.md` for common issues
3. Check Django logs: `python manage.py runserver`
4. Check React console: DevTools → Console tab
5. Verify MongoDB: `mongosh` → `use compliance_copilot`

---

## 📄 License

This project is part of the BYTE-CODING initiative for financial compliance.

---

**Version**: 1.0.0  
**Last Updated**: January 2024  
**Status**: ✅ MongoDB Integration Complete

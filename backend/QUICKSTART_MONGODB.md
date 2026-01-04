# MongoDB + Django Quick Start

## 5-Minute Setup

### 1. Start MongoDB (pick one)

**Local:**
```bash
mongod
```

**Docker:**
```bash
docker run -d -p 27017:27017 mongo
```

### 2. Seed Data

```bash
cd backend/django_project
python setup_mongodb.py
```

### 3. Run Backend

```bash
python manage.py runserver
```

### 4. Run Frontend

```bash
cd Frontend/insightful-copilot-dashboard-main
npm run dev
```

### 5. Login

- Email: `john@example.com`
- Password: `testpass123`

## Data Now Persisted In MongoDB

✓ **Login Status** - Email, name, last login timestamp  
✓ **Transaction Amounts** - Income/expense history with risk levels  
✓ **Tax Pending** - Amount owed, deadline, filing status  

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/login` | POST | Login (checks MongoDB users) |
| `/api/dashboard/summary` | GET | Tax summary (reads tax_pending from MongoDB) |
| `/api/transactions/` | GET | Transaction list (from MongoDB if email provided) |
| `/api/tax-status/` | GET | Tax details (all from MongoDB) |
| `/api/calendar/` | GET | Compliance calendar |
| `/api/reports/` | GET | Report list |

## MongoDB Collections

```
compliance_copilot
├── users (login credentials)
├── transactions (amounts + risk)
├── tax_statuses (tax pending + deadlines)
└── compliance_alerts (warnings)
```

## Next Steps

- Update React components to pass `email` parameter to APIs
- Display `tax_pending` on Dashboard
- Show `status` and `filing_deadline` on Reports page
- Add transaction filtering by date range
- Implement password hashing (bcrypt)

See `MONGODB_SETUP.md` for detailed setup guide.

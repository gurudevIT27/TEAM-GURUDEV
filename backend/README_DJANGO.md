Django backend scaffold

This folder contains a minimal Django project (`django_project`) and an `api` app
which mirrors the previous FastAPI endpoints.

Quick start (from the `backend` folder):

1. Create a virtual environment and install requirements:

```bash
python -m venv .venv
. .venv/bin/activate   # on Windows: .\.venv\Scripts\activate
pip install -r requirements.txt
```

2. Run migrations and start server:

```bash
cd django_project
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

3. The React frontend can continue to run and call endpoints at `http://127.0.0.1:8000`.

Notes:
- The ML code under `ml/predict_risk.py` is reused; ensure `ml/risk_model.pkl` exists.
- CORS is configured for `http://localhost:5173` and `http://127.0.0.1:5173`.

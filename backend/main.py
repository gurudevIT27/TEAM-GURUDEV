from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine

from routers import (
    auth_routes,
    dashboard_routes,
    transaction_routes,
    analytics_routes,
    calendar_routes,
    copilot_routes,
    ml_routes
)

app = FastAPI(title="Tax & Compliance Copilot API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    # Allow both localhost and 127.0.0.1 for the frontend dev server
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database initialization
Base.metadata.create_all(bind=engine)

# Router registrations
app.include_router(auth_routes.router)
app.include_router(dashboard_routes.router)
app.include_router(transaction_routes.router)
app.include_router(analytics_routes.router)
app.include_router(calendar_routes.router)
app.include_router(copilot_routes.router)
app.include_router(ml_routes.router)


@app.get("/")
def root():
    return {"message": "Tax & Compliance Copilot API is running"}

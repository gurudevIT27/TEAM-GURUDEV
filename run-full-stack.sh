#!/bin/bash
# Run MongoDB + Django + React Full Stack
# This file documents all commands needed to get the app running

echo "=========================================="
echo "BYTE-CODING Full Stack Setup"
echo "=========================================="
echo ""

# Step 1: Start MongoDB
echo "Step 1: Starting MongoDB..."
echo "  - Local: mongod"
echo "  - Docker: docker run -d -p 27017:27017 mongo"
echo ""
echo "Choose one and run in a new terminal, then continue..."
echo ""

# Step 2: Seed MongoDB
echo "Step 2: Seed MongoDB data..."
cd backend/django_project
echo "  Running: python setup_mongodb.py"
python setup_mongodb.py
echo ""

# Step 3: Start Django
echo "Step 3: Starting Django backend..."
echo "  Running: python manage.py runserver"
echo "  Backend will be available at http://127.0.0.1:8000"
echo ""
python manage.py runserver &
DJANGO_PID=$!
echo "  Django PID: $DJANGO_PID"
echo ""

# Step 4: Start React
echo "Step 4: Starting React frontend..."
cd ../../Frontend/insightful-copilot-dashboard-main
echo "  Running: npm run dev"
echo "  Frontend will be available at http://localhost:5173"
npm run dev &
REACT_PID=$!
echo "  React PID: $REACT_PID"
echo ""

echo "=========================================="
echo "Application Started!"
echo "=========================================="
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://127.0.0.1:8000"
echo ""
echo "Login Credentials:"
echo "  Email: john@example.com"
echo "  Password: testpass123"
echo ""
echo "To stop:"
echo "  kill $DJANGO_PID  # Stop Django"
echo "  kill $REACT_PID   # Stop React"
echo ""
echo "Django processes running:"
ps aux | grep django | grep -v grep
echo ""

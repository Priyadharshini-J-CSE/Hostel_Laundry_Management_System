# Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running

## Setup Steps

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3. Start MongoDB
Make sure MongoDB is running on localhost:27017

### 4. Seed the Database
```bash
cd backend
npm run seed
```

This creates:
- 6 washing stones (S1-S6)
- 4 washing machines (M1-M4)
- Sample users:
  - student1 / password
  - student2 / password
  - dhobi1 / password

### 5. Start Backend Server
```bash
cd backend
npm start
```
Server runs on http://localhost:5000

### 6. Start Frontend (in new terminal)
```bash
cd frontend
npm start
```
App opens at http://localhost:3000

## Test the Application

1. Go to http://localhost:3000
2. Login with:
   - Username: student1
   - Password: password
3. Explore student features
4. Logout and login as dhobi1 to test dhobi features

## Troubleshooting

- **MongoDB connection error**: Ensure MongoDB is running
- **Port already in use**: Change PORT in backend/.env
- **CORS errors**: Check backend CORS configuration

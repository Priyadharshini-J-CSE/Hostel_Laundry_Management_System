# Hostel Laundry Management System - MERN Stack

A comprehensive laundry management system for hostels built with MongoDB, Express.js, React, and Node.js.

## Features

### For Students:
- Book washing stones and machines
- Request laundry service from dhobis
- Track laundry request status
- Report lost items with image upload
- Receive notifications

### For Dhobis:
- View and manage laundry requests
- Accept/reject requests
- Update laundry status (Collected, Washing, Ironing, Ready, Delivered)
- Respond to lost item reports

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer

## Project Structure

```
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Authentication middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── uploads/         # Uploaded files
│   ├── .env             # Environment variables
│   ├── package.json
│   └── server.js        # Entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── pages/       # React pages
    │   ├── services/    # API services
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (already created) and configure:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/laundry_db
JWT_SECRET=your_jwt_secret_key_change_in_production
```

4. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Student Routes (Protected)
- `GET /api/student/stones` - Get all stones
- `POST /api/student/stones/:stoneId/book` - Book a stone
- `GET /api/student/machines` - Get all machines
- `POST /api/student/machines/:machineId/book` - Book a machine
- `POST /api/student/laundry-requests` - Create laundry request
- `GET /api/student/laundry-requests` - Get user's laundry requests
- `POST /api/student/lost-items` - Report lost item
- `GET /api/student/notifications` - Get notifications

### Dhobi Routes (Protected)
- `GET /api/dhobi/laundry-requests` - Get all laundry requests
- `PUT /api/dhobi/laundry-requests/:requestId` - Update request status
- `GET /api/dhobi/lost-items` - Get all lost items
- `PUT /api/dhobi/lost-items/:itemId` - Respond to lost item

## Database Models

### User
- username, password, email, role (STUDENT/DHOBI), lastCancelTime

### Stone
- stoneNumber, available, bookedBy, bookedAt, bookedUntil

### Machine
- machineNumber, available, bookedBy, bookedAt, bookedUntil

### LaundryRequest
- studentId, studentName, description, status, dhobiId, currentStage

### LostFound
- reportedBy, itemDescription, imageUrl, type, status, response

### Notification
- userId, message, read

## Usage

1. Start MongoDB service
2. Start backend server (port 5000)
3. Start frontend app (port 3000)
4. Register as Student or Dhobi
5. Login and access role-specific dashboard

## Initial Data Setup

To populate initial data (stones and machines), you can create a seed script or manually add them via MongoDB:

```javascript
// Example: Add stones
db.stones.insertMany([
  { stoneNumber: 'S1', available: true },
  { stoneNumber: 'S2', available: true },
  { stoneNumber: 'S3', available: true },
  { stoneNumber: 'S4', available: true },
  { stoneNumber: 'S5', available: true },
  { stoneNumber: 'S6', available: true }
]);

// Example: Add machines
db.machines.insertMany([
  { machineNumber: 'M1', available: true },
  { machineNumber: 'M2', available: true },
  { machineNumber: 'M3', available: true },
  { machineNumber: 'M4', available: true }
]);
```

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes with middleware
- CORS enabled for frontend-backend communication

## Future Enhancements

- Real-time notifications with Socket.io
- Email notifications
- Payment integration
- Advanced booking system with time slots
- Admin dashboard
- Mobile app

## License

MIT

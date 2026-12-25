# EyeROV Equipment Tracker

A full-stack equipment management application built to track equipment details and monitor their operational status. It supports user authentication, equipment CRUD operations, and real-time updates across multiple connected clients.

## Features

- **User Authentication:** User registration and login using JWT authentication.
- **Equipment Management:** Add, view, edit, and delete equipment.
- **Real-Time Synchronization:** Equipment changes are broadcast to connected clients using Socket.IO.
- **Dashboard Statistics:** Displays equipment totals and status-based counts.
- **Search:** Search equipment by ID, name, type, or notes.
- **Status Filtering:** Filter equipment by Operational, Deployed, Maintenance, or Offline status.
- **Inline Status Updates:** Change equipment status directly from the equipment table.
- **Data Persistence:** Store equipment and user information in MongoDB.

## Tech Stack

**Frontend**
- React
- Vite
- React Router
- Socket.IO Client
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT (JSON Web Tokens)
- bcryptjs

## Project Structure

```text
equipment-tracker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── equipmentController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── Equipment.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── equipmentRoutes.js
│   │   ├── seed.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/JithinManjunadh/eyerov-equipment-tracker.git
cd eyerov-equipment-tracker
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your MongoDB connection string and a secure JWT secret.

### 3. Seed the database (Optional)

To insert the sample equipment records:

```bash
npm run seed
```

**Note:** The seed script deletes all existing equipment records before inserting the sample data. Only run this when you are okay with replacing the current equipment collection.

### 4. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 5. Set up the frontend

Open a separate terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser to use the application.

## API Endpoints

All equipment endpoints require a valid JWT token in the Authorization header.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Equipment

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/equipment` | Retrieve all equipment |
| POST | `/api/equipment` | Add new equipment |
| PUT | `/api/equipment/:id` | Update equipment |
| DELETE | `/api/equipment/:id` | Delete equipment |

### Equipment Data Format

```json
{
  "equipmentId": "ROV-004",
  "name": "TUNA ROV Unit #04",
  "type": "ROV",
  "status": "Operational",
  "notes": "Ready for deployment."
}
```

Supported equipment statuses:

- Operational
- Deployed
- Maintenance
- Offline

## Authentication

The application uses JWT-based authentication.

- Passwords are hashed using bcryptjs before being stored.
- Successful login returns a JWT token.
- Protected equipment API routes validate the token through authentication middleware.
- The frontend stores the token and includes it in API requests.
- Socket.IO connections are also authenticated using the JWT token.

## Real-Time Updates

Socket.IO is used to synchronize equipment changes across connected browser sessions.

When equipment is added, updated, or deleted:

1. The frontend sends the request to the backend API.
2. The backend updates the MongoDB database.
3. The backend emits a Socket.IO event.
4. Connected clients receive the event and update their equipment data without refreshing the page.

This keeps the equipment information synchronized across multiple users.

## Database

MongoDB is used to store application data.

The Equipment model includes:

| Field | Description |
|---|---|
| equipmentId | Unique equipment identifier |
| name | Equipment name |
| type | Equipment category |
| status | Current equipment status |
| notes | Additional information |
| createdAt | Record creation timestamp |
| updatedAt | Last update timestamp |

Mongoose timestamps automatically maintain `createdAt` and `updatedAt`.

## Future Improvements

- Docker-based application setup.
- Additional dashboard and equipment management enhancements.
# Task Management App

A full-stack web application for managing tasks with user authentication. Built with React frontend and Node.js/Express backend, featuring a PostgreSQL database with TypeORM.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Frontend Routes](#frontend-routes)
- [Database Schema](#database-schema)
- [Authentication](#authentication)
- [Project Screenshots](#project-screenshots)
- [Development](#development)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This is a comprehensive Task Management application that allows users to:
- Register and login with secure authentication
- Create, read, update, and delete tasks
- Track task status (Pending, In Progress, Done)
- Set due dates for tasks
- View tasks in a responsive, modern UI

The application follows a clean architecture with separation of concerns between frontend and backend, using RESTful API principles.

## ✨ Features

### User Features
- **User Authentication**: Secure registration and login with JWT tokens
- **User Profile Management**: Create, view, update, and delete user profiles
- **Task Management**: Full CRUD operations for tasks
- **Task Status Tracking**: Three status options (Pending, In Progress, Done)
- **Due Date Management**: Set and track due dates for tasks
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Technical Features
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for secure password storage
- **RESTful API**: Clean and well-structured API endpoints
- **TypeORM**: Type-safe database operations with automatic migrations
- **CORS Enabled**: Cross-origin resource sharing for frontend-backend communication
- **Responsive UI**: Modern, dark-themed interface with responsive breakpoints

## 🛠 Technology Stack

### Frontend
- **React** (v19.2.0) - UI library
- **React Router DOM** (v6.28.0) - Client-side routing
- **Axios** (v1.13.1) - HTTP client for API calls
- **CSS3** - Custom styling with CSS variables and responsive design

### Backend
- **Node.js** - Runtime environment
- **Express** (v5.1.0) - Web framework
- **TypeORM** (v0.3.27) - ORM for database operations
- **PostgreSQL** - Relational database (via `pg` driver)
- **bcryptjs** (v2.4.3) - Password hashing
- **jsonwebtoken** (v9.0.2) - JWT token generation and verification
- **dotenv** (v17.2.3) - Environment variable management
- **CORS** (v2.8.5) - Cross-origin resource sharing

### Database
- **PostgreSQL** - Primary database (default)
- **TypeORM** - Database abstraction layer with synchronization

## 📁 Project Structure

```
crud-project/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express app configuration
│   │   ├── server.js              # Server entry point
│   │   ├── config/
│   │   │   └── data-source.js     # TypeORM database configuration
│   │   ├── controllers/
│   │   │   ├── authController.js  # Authentication logic
│   │   │   ├── taskController.js  # Task CRUD operations
│   │   │   └── userController.js  # User CRUD operations
│   │   ├── entity/
│   │   │   ├── User.js            # User entity schema
│   │   │   └── Task.js            # Task entity schema
│   │   ├── middleware/
│   │   │   └── auth.js            # JWT authentication middleware
│   │   └── routes/
│   │       ├── authRoutes.js      # Authentication routes
│   │       ├── taskRoutes.js      # Task routes
│   │       └── userRoutes.js      # User routes
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │   └── index.html             # HTML template
│   ├── src/
│   │   ├── api.js                 # API client configuration
│   │   ├── App.js                 # Main app component with routing
│   │   ├── index.js               # React entry point
│   │   ├── index.css              # Global styles
│   │   ├── components/
│   │   │   ├── UserForm.js        # User form component
│   │   │   └── UserList.jsx       # User list component
│   │   └── pages/
│   │       ├── Login.jsx          # Login page
│   │       ├── Register.jsx       # Registration page
│   │       └── Tasks.jsx          # Tasks management page
│   ├── package.json
│   └── package-lock.json
│
└── README.md                      # This file
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** (optional, for version control)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd crud-project
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration (Option 1: Individual parameters)
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=taskmanagement

# OR Database Configuration (Option 2: Connection URL)
# DB_URL=postgresql://username:password@localhost:5432/taskmanagement

# JWT Secret (Change this in production!)
JWT_SECRET=your_super_secret_jwt_key_here
```

### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory (optional):

```env
REACT_APP_API_BASE=http://localhost:5000/api
```

If not set, the frontend defaults to `http://localhost:5000/api`.

### Database Setup

1. **Create PostgreSQL Database**:

```sql
CREATE DATABASE taskmanagement;
```

2. **Verify Database Connection**:

The backend will automatically create tables using TypeORM's `synchronize: true` feature. Ensure PostgreSQL is running and accessible.

## 🏃 Running the Application

### Start the Backend Server

```bash
cd backend
npm start
```

The server will start on `http://localhost:5000` (or the port specified in `.env`).

You should see:
```
🚀 Server running on port 5000
✅ Database connected successfully
📊 Database: taskmanagement
```

### Start the Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (201 Created)**:
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (200 OK)**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Task Endpoints

All task endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

#### Create Task
```http
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive README",
  "dueDate": "2025-12-31",
  "status": "pending"
}
```

**Response (201 Created)**:
```json
{
  "id": 1,
  "title": "Complete project documentation",
  "description": "Write comprehensive README",
  "dueDate": "2025-12-31T00:00:00.000Z",
  "status": "pending",
  "userId": 1,
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z"
}
```

#### Get All Tasks
```http
GET /api/tasks
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Write comprehensive README",
    "dueDate": "2025-12-31T00:00:00.000Z",
    "status": "pending",
    "userId": 1,
    "createdAt": "2025-01-15T10:30:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z"
  }
]
```

#### Get Task by ID
```http
GET /api/tasks/:id
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
{
  "id": 1,
  "title": "Complete project documentation",
  "description": "Write comprehensive README",
  "dueDate": "2025-12-31T00:00:00.000Z",
  "status": "pending",
  "userId": 1,
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z"
}
```

#### Update Task
```http
PUT /api/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated task title",
  "status": "in_progress"
}
```

**Response (200 OK)**:
```json
{
  "id": 1,
  "title": "Updated task title",
  "description": "Write comprehensive README",
  "dueDate": "2025-12-31T00:00:00.000Z",
  "status": "in_progress",
  "userId": 1,
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T11:00:00.000Z"
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
{
  "affected": 1
}
```

### User Endpoints

#### Create User
```http
POST /api/users
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123"
}
```

#### Get All Users
```http
GET /api/users
```

#### Get User by ID
```http
GET /api/users/:id
```

#### Update User
```http
PUT /api/users/:id
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane.smith@example.com"
}
```

#### Delete User
```http
DELETE /api/users/:id
```

## 🎨 Frontend Routes

### Public Routes

- `/login` - User login page
- `/register` - User registration page

### Protected Routes (Requires Authentication)

- `/tasks` - Main tasks management page
  - Create new tasks
  - View all tasks in a grid layout
  - Edit existing tasks
  - Delete tasks
  - Filter by status (Pending, In Progress, Done)

### Route Protection

- Unauthenticated users are automatically redirected to `/login`
- Authenticated users are redirected to `/tasks` from the root path
- The root path `/` redirects based on authentication status

## 🗄️ Database Schema

### Users Table

| Column     | Type      | Constraints           |
|------------|-----------|-----------------------|
| id         | INT       | Primary Key, Auto Inc |
| name       | VARCHAR   | Not Null              |
| email      | VARCHAR   | Unique, Not Null      |
| password   | VARCHAR   | Not Null (hashed)     |
| createdAt  | TIMESTAMP | Auto                  |
| updatedAt  | TIMESTAMP | Auto                  |

### Tasks Table

| Column     | Type      | Constraints           |
|------------|-----------|-----------------------|
| id         | INT       | Primary Key, Auto Inc |
| title      | VARCHAR   | Not Null              |
| description| TEXT      | Nullable              |
| status     | VARCHAR   | Default: 'pending'   |
| dueDate    | TIMESTAMP | Nullable              |
| userId     | INT       | Foreign Key (users.id)|
| createdAt  | TIMESTAMP | Auto                  |
| updatedAt  | TIMESTAMP | Auto                  |

**Indexes:**
- `IDX_TASK_USER` on `userId` column

**Task Status Values:**
- `pending` - Task is not started
- `in_progress` - Task is currently being worked on
- `done` - Task is completed

## 🔐 Authentication

### JWT Token Structure

The JWT token contains:
```json
{
  "userId": 1,
  "email": "user@example.com",
  "iat": 1234567890,
  "exp": 1235173890
}
```

### Token Expiration

- Default expiration: **7 days**
- Token is stored in `localStorage` on the frontend
- Token is automatically included in API requests via Axios interceptors

### Authentication Flow

1. User registers or logs in
2. Backend generates JWT token
3. Frontend stores token in `localStorage`
4. Token is included in `Authorization` header for all protected routes
5. Backend middleware validates token on each request
6. User data is extracted from token and attached to `req.user`

### Protected Routes

All task routes require authentication:
- Middleware: `auth.js` validates JWT token
- On failure: Returns `401 Unauthorized`
- On success: Attaches `req.user` with `userId` and `email`

## 📱 Responsive Design

The application features a responsive design optimized for:

- **Desktop** (1200px+): Maximum width 1600px, larger fonts, enhanced spacing
- **Tablet** (768px - 1199px): Maximum width 1400px, medium fonts
- **Mobile** (< 768px): Full width, optimized for touch interactions

### Design Features

- Dark theme with modern color palette
- Smooth transitions and hover effects
- Card-based layout for tasks
- Responsive grid system for task display
- Centered forms for login/register
- Sticky header navigation

## 🔧 Development

### Backend Development

```bash
cd backend
npm start
```

- Server runs on port 5000 (configurable)
- TypeORM synchronizes database schema automatically
- Database logging enabled in development mode

### Frontend Development

```bash
cd frontend
npm start
```

- React development server with hot reload
- Opens automatically at http://localhost:3000
- API calls proxy to backend at http://localhost:5000

### Code Structure Best Practices

- **Controllers**: Handle request/response logic
- **Routes**: Define API endpoints
- **Middleware**: Handle authentication and cross-cutting concerns
- **Entities**: Define database schema
- **Components**: Reusable UI components
- **Pages**: Full page components with routing

## 🐛 Troubleshooting

### Database Connection Issues

**Problem**: `Database connection failed`

**Solutions**:
1. Verify PostgreSQL is running:
   ```bash
   # Windows
   net start postgresql-x64-XX
   
   # Linux/Mac
   sudo service postgresql start
   ```

2. Check database credentials in `.env`
3. Ensure database exists: `CREATE DATABASE taskmanagement;`
4. Verify network connectivity to database server

### CORS Errors

**Problem**: `Access-Control-Allow-Origin` errors

**Solution**: Ensure CORS is enabled in `backend/src/app.js` (already configured)

### JWT Token Issues

**Problem**: `Invalid token` or `Missing token`

**Solutions**:
1. Clear browser localStorage: `localStorage.clear()`
2. Login again to get a new token
3. Verify `JWT_SECRET` matches in backend `.env`

### Port Already in Use

**Problem**: `Port 5000 is already in use`

**Solutions**:
1. Change `PORT` in backend `.env`
2. Kill the process using the port:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # Linux/Mac
   lsof -ti:5000 | xargs kill
   ```

### Frontend Not Connecting to Backend

**Problem**: API calls fail with network errors

**Solutions**:
1. Verify backend server is running
2. Check `REACT_APP_API_BASE` in frontend `.env`
3. Ensure backend CORS is configured correctly
4. Check browser console for detailed error messages

## 📝 Notes

- **TypeORM Synchronize**: The database schema is automatically synchronized. In production, consider using migrations instead.
- **Password Security**: Passwords are hashed using bcrypt with 10 salt rounds.
- **JWT Secret**: Change the default JWT secret in production environments.
- **Database**: The application uses PostgreSQL by default. TypeORM supports multiple database types.

## 🚀 Future Enhancements

Potential improvements for the application:

- [ ] Task filtering and search functionality
- [ ] Task categories/tags
- [ ] Task priority levels
- [ ] Email notifications for due tasks
- [ ] Task sharing and collaboration
- [ ] File attachments for tasks
- [ ] Task comments/notes
- [ ] Dashboard with task statistics
- [ ] Dark/light theme toggle
- [ ] Export tasks to CSV/PDF
- [ ] Task reminders and notifications
- [ ] User profile page with avatar
- [ ] Password reset functionality
- [ ] Email verification on registration

## 📄 License

This project is open source and available under the [ISC License](https://opensource.org/licenses/ISC).

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Happy Task Managing! 🎉**


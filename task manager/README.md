# MERN Stack Task Management System

A full-stack, highly interactive, and responsive Task Management application built as part of the CantiLever Web Development Internship. The application helps users organize their daily schedules, manage tasks with full CRUD operations, and apply filtering/sorting options to streamline productivity.

* **Live Demo:** [https://task-manager-cantilever.netlify.app/](https://task-manager-cantilever.netlify.app/)

---

## Features

### 🔐 Secure Authentication & Session Management
- **User Registration & Login:** Protected by secure hashing (`bcryptjs`) on the backend.
- **JWT Authentication:** Stateful user authentication via JSON Web Tokens passed in request headers.
- **Private Workspaces:** Each user only sees, creates, edits, and deletes their own personal tasks.

### 📋 Task Management (CRUD)
- **Create Tasks:** Add tasks with titles, detailed descriptions, due dates, priorities (e.g., Low, Medium, High), and initial statuses.
- **Read & View:** A clean dashboard presenting tasks in an organized layout.
- **Update Tasks:** Modify task details or toggle completion status instantly from the dashboard.
- **Delete Tasks:** Remove completed or obsolete tasks.

### 🔍 Filtering & Sorting Options
- **Status Filtering:** Quickly filter tasks by "All", "Pending", or "Completed" status.
- **Priority Filtering:** Filter tasks based on urgency levels.
- **Due Date Sorting:** Sort tasks chronologically to keep track of upcoming deadlines.

### 📱 Responsive & Modern Interface
- Built with a **modern dashboard aesthetic** featuring Lucide React icons.
- Fully responsive layout that adapts to mobile, tablet, and desktop viewports.
- Micro-interactions (hover effects, status toggles) to provide a smooth user experience.

---

## Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19 (Vite), Tailwind CSS, React Router v7, Axios, Lucide React |
| **Backend** | Node.js, Express.js, Mongoose, bcryptjs, jsonwebtoken |
| **Database** | MongoDB (Atlas / Community Edition) |
| **Deployment** | Netlify (Frontend) |

---

## Directory Structure

```text
task manager/
├── backend/                 # Express Backend API
│   ├── config/              # MongoDB connection configuration
│   ├── controllers/         # Authentication and Task controllers
│   ├── middleware/          # JWT authentication middleware
│   ├── models/              # Mongoose schemas (User, Task)
│   ├── routes/              # Express API endpoints
│   ├── server.js            # Server entry point
│   └── package.json
└── frontend/                # React Frontend Application
    ├── src/
    │   ├── assets/          # Icons and images
    │   ├── components/      # UI components (Sidebar, TaskCard, TaskDetail, TaskForm)
    │   ├── context/         # Authentication context provider
    │   ├── views/           # Views (Dashboard, LoginRegister)
    │   ├── App.jsx          # Routing configuration
    │   └── main.jsx         # App bootstrapping
    ├── package.json
    └── tailwind.config.js
```

---

## Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB account or local installation

### 1. Backend Server Setup
1. Navigate to the backend folder:
   ```bash
   cd "task manager/backend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `task manager/backend` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Client Setup
1. Navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `task manager/frontend` directory:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Create a new user account.
- `POST /api/auth/login` - Authenticate user and return JWT token.

### Task Routes (All Require JWT)
- `GET /api/tasks` - Retrieve all tasks for the logged-in user (supports query parameters for sorting and filtering).
- `GET /api/tasks/:id` - Fetch details of a specific task.
- `POST /api/tasks` - Create a new task.
- `PUT /api/tasks/:id` - Update an existing task.
- `DELETE /api/tasks/:id` - Delete a task.

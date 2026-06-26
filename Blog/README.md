# MERN Stack Blog Application

A full-stack, responsive blogging platform built as part of the CantiLever Web Development Internship. The application allows users to register, log in, create, edit, view, and delete blog posts using a rich-text editor, with complete persistence using MongoDB.

* **Live Demo:** [https://blog-cantilever.netlify.app/](https://blog-cantilever.netlify.app/)

---

## Features

### 👤 User Authentication & Authorization
- **Secure Registration:** Passwords are encrypted on the backend using `bcryptjs` before storage.
- **JWT-Based Login:** Users receive a JSON Web Token upon successful login to authenticate subsequent API requests.
- **Session Persistence:** Persistent login status with secure client-side storage.
- **Access Control:** Protected frontend routes and backend middleware ensure that only authenticated authors can create, edit, or delete their own posts.

### 📝 Blog Post Management (CRUD)
- **Create Posts:** Add new posts with a title, summary, cover image URL, and body content.
- **Rich Text Editor:** Integration of `react-quill-new` for dynamic text formatting (bold, italics, lists, links, code blocks, etc.).
- **Read Posts:** Browse all posts on the homepage and read full articles on dedicated detail pages.
- **Update Posts:** Edit existing articles through pre-populated forms.
- **Delete Posts:** Authors can permanently delete their own articles.

### 📱 Responsive User Interface
- Styled with **Tailwind CSS** to ensure a mobile-first, responsive experience across mobile, tablet, and desktop screens.
- Modern layout featuring a clean navigation bar, grid-based post cards, and a minimalist design.

---

## Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19 (Vite), Tailwind CSS, React Router v7, Axios, React Quill |
| **Backend** | Node.js, Express.js, Mongoose, bcryptjs, jsonwebtoken, Morgan |
| **Database** | MongoDB (Atlas / Community Edition) |
| **Deployment** | Netlify (Frontend) |

---

## Directory Structure

```text
Blog/
├── client/                  # React Frontend Application
│   ├── src/
│   │   ├── api/             # Axios API clients for Auth and Posts
│   │   ├── components/      # Reusable components (Navbar, Footer, ProtectedRoute, Toast)
│   │   ├── context/         # Auth and Toast Context Providers
│   │   ├── pages/           # Page views (Home, Login, Register, BlogList, Detail, Create, Edit)
│   │   ├── App.jsx          # Main routing and entry point
│   │   └── main.jsx         # ReactDOM render
│   ├── package.json
│   └── tailwind.config.js
└── server/                  # Express Backend API
    ├── config/              # MongoDB connection configuration
    ├── controllers/         # Auth and Post route controllers
    ├── middleware/          # Authentication verification middleware
    ├── models/              # Mongoose schemas (User, Post)
    ├── routes/              # Express API endpoints
    ├── server.js            # Server entry point
    └── package.json
```

---

## Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB account or local installation

### 1. Backend Server Setup
1. Navigate to the server folder:
   ```bash
   cd Blog/server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `Blog/server` directory and configure the following variables:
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
1. Navigate to the client folder:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.production` or `.env` file in the `Blog/client` directory and configure your backend API URL:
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
- `POST /api/auth/login` - Authenticate user and return token.
- `GET /api/auth/profile` - Retrieve current user profile (Requires JWT).

### Blog Post Routes
- `GET /api/posts` - Fetch all blog posts.
- `GET /api/posts/:id` - Fetch details of a single post.
- `POST /api/posts` - Create a new blog post (Requires JWT).
- `PUT /api/posts/:id` - Edit a post (Requires JWT & Ownership).
- `DELETE /api/posts/:id` - Delete a post (Requires JWT & Ownership).

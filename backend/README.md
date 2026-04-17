# ⚙️ TaskFlow Backend

## 🧾 Overview

**TaskFlow Backend** is the REST API that powers the TaskFlow application.  
It handles authentication, task management, business logic, and communication with the PostgreSQL database.

The backend is fully deployed and currently operational, with continuous improvements focused on scalability, security, and maintainability.

---

## 🌐 Live API

- **Production Server:** Render
- **Database:** Neon PostgreSQL

---

## 📌 Current Status

✅ Fully deployed and working  
✅ Authentication system completed  
✅ Task CRUD completed  
✅ Filtering and search completed  
✅ Sorting and pagination completed  
⚠️ Ongoing refactors and improvements  
🚀 Continuous development

---

## 🧱 Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Neon Database
- JWT Authentication
- bcrypt
- Cookie-based sessions
- Middleware Architecture

---

## 🔐 Authentication & Security

- User Registration
- User Login / Logout
- JWT Token Authentication
- HTTP-Only Cookies
- Password Hashing with bcrypt
- Protected Routes Middleware
- CORS Configuration for Frontend Integration

---

## 📡 API Features

## Auth Routes

- Register user
- Login user
- Logout user
- Get authenticated user

## Task Routes

- Create task
- Get user tasks
- Get task by ID
- Update task
- Delete task

---

## 🔎 Advanced Features

- Filter by task status
- Filter by priority
- Search tasks by title
- Dynamic sorting
- Pagination system
- Optimized relational queries

---

## 🏗️ Project Structure

```bash
backend/
├── src/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   ├── controllers/
│   └── server.js
│
├── package.json
└── .env
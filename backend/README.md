# ⚙️ TaskFlow Backend

## 🚧 Status

Active development — not production-ready.

---

## 📖 Description

This is the backend API for **TaskFlow**, responsible for authentication, task management, and data persistence.

---

## 🧱 Tech Stack

* Node.js
* Express
* PostgreSQL
* JWT (authentication)
* bcrypt (password hashing)

---

## 🔐 Authentication System

* JWT-based authentication
* Secure password hashing using bcrypt
* Middleware for protected routes

---

## 📡 API Features

### Auth

* Register user
* Login user

### Tasks

* Create task
* Get tasks
* Update task
* Delete task

---

## 🔎 Advanced Features

* Filtering (status, priority)
* Search by text
* Cursor-based pagination
* Dynamic sorting


## ⚙️ Installation

```bash
npm install
npm run dev
```

---

## 🔐 Environment Variables

```env
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/taskflow
JWT_SECRET=your_secret
```

---

## ⚠️ Current Limitations

* Limited validation
* No automated tests yet
* Possible refactors in structure

---

## 🎯 Goals

* Improve scalability
* Add testing
* Strengthen security
* Optimize performance

---

## 📌 Notes

Backend is evolving and subject to changes.

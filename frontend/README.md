# 🎨 TaskFlow Frontend

## 🧾 Overview

**TaskFlow Frontend** is the client-side application that provides the user interface for the TaskFlow platform.

It allows users to manage tasks, authenticate securely, organize workflows, and interact with the backend API through a responsive and modern interface.

The frontend is fully deployed and operational, with continuous improvements focused on UI/UX, performance, and scalability.

---

## 🌐 Live Application

- **Frontend Deployment:** Vercel
- **Backend API:** Render
- **Database:** Neon PostgreSQL

---

## 📌 Current Status

✅ Fully deployed and working  
✅ Authentication UI completed  
✅ Task CRUD interface completed  
✅ Filters and search completed  
✅ Protected routes completed  
✅ Session persistence completed  
⚠️ Statistics page in progress  
⚠️ Settings page in progress  
🚀 Continuous UI/UX improvements

---

## 🧱 Tech Stack

- React
- React Router DOM
- React Hook Form
- Axios
- Context API
- CSS / Responsive Design
- Vite

---

## ⚙️ Core Features

## 🔐 Authentication

- Login page
- Register page
- Form validation
- Persistent sessions
- Protected navigation routes

## 📋 Task Management

- View tasks
- Create tasks
- Edit tasks
- Delete tasks
- Change task status
- Priority management
- Due date handling

## 🔎 Filtering & Search

- Filter by status
- Filter by priority
- Search by task title
- Dynamic sorting
- Pagination system

## 📊 Dashboard

- Personal task summary
- Quick task overview
- Activity visualization

---

## 🧠 Frontend Architecture

```bash
frontend/
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   └── routes/
│
├── public/
├── package.json
└── vite.config.js
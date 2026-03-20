# 🎨 TaskFlow Frontend

## 🚧 Status

Work in progress — UI and features are still evolving.

---

## 📖 Description

The frontend of **TaskFlow** provides the user interface for interacting with the task management system.

---

## 🧱 Tech Stack

* React
* React Hook Form
* Axios (primary HTTP client)

---

## ⚙️ Features

### 🔐 Authentication UI

* Login form
* Register form
* Form handling with React Hook Form

### 📋 Task Management UI

* Task list display
* Create / edit / delete tasks
* Integration with backend API

### 🔎 Filtering & Search

* Filter by status and priority
* Search tasks

---

## 🧠 Architecture


---

## 🔗 API Communication

Uses **Axios** to interact with the backend.

```js
axios.get("/tasks", {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

---

## 🧩 Features in Progress

* UI/UX improvements
* Global state management
* Notifications (toasts)
* Error handling
* Protected routes
* Session persistence

---

## ⚠️ Current Limitations

* UI not finalized
* Limited user feedback
* No loading states yet

---

## 🚀 Installation

```bash
npm install
npm run dev
```

---

## 🎯 Goals

* Build a clean and intuitive UI
* Improve user experience
* Keep components scalable and reusable

---

## 📌 Notes

Frontend is under continuous improvement.

✨ *Designing the experience...*

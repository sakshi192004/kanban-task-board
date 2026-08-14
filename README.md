# Kanban Task Board

A responsive Trello-style Kanban Task Board built with React.js, Vite, and Tailwind CSS.

## 🚀 Live Demo

🔗Live Website:https://kanban-task-board-wheat.vercel.app/

🔗Demo Video:https://drive.google.com/file/d/1ZW7PuER-z6rqJMFsZNc8rhvxQ-AWezFU/view?usp=drive_link

🔗GitHub Repository: https://github.com/sakshi192004/kanban-task-board

📸 Screenshots
![Kanban Task Board](/src/assets/screenshot.png)

## 📌 About The Project

Kanban Task Board is a task management web application that allows users to create, manage, organize, and track tasks across three workflow stages:

- To Do
- In Progress
- Done

The project was developed as part of Sprint 05 to understand modern React development, component architecture, state management, props, and client-side persistence.

## ✨ Features

### Phase 1 — Core Features

- Create new tasks
- Delete tasks
- Move tasks between columns
- Three-column Kanban layout
- React state management using `useState`
- Component-based architecture
- Props and callback functions

### Phase 2 — UI/UX & Persistence

- Inline task editing
- High, Medium, and Low priority
- Priority-based card styling
- Browser `localStorage` persistence
- Responsive design
- Tailwind CSS styling

### Phase 3 — Advanced Features

- Global task search
- Real-time task filtering

## 🛠️ Tech Stack

- React.js
- Vite
- Tailwind CSS
- JavaScript
- HTML5
- CSS3
- Browser localStorage

## 📂 Project Structure

```text
src/
├── components/
│   ├── Board/
│   │   ├── KanbanBoard.jsx
│   │   └── Column.jsx
│   │
│   ├── Task/
│   │   ├── AddTask.jsx
│   │   └── TaskCard.jsx
│   │
│   └── UI/
│
├── App.jsx
├── main.jsx
└── index.css
# TaskFlow - Week 3 Foundation

A project and task management web application for small teams.

## Tech Stack
- **Frontend:** React (Vite), React Router DOM
- **Backend:** Node.js, Express.js
- **Database:** MySQL (`taskflow_db` with `users`, `projects`, `tasks` tables)

## How to Run Locally

### 1. Database
Run `backend/schema.sql` in MySQL Workbench and configure `backend/.env` with your MySQL credentials.

### 2. Backend
```bash
cd backend
npm install
node server.js
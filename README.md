# 🚀 Student Management System (Full-Stack)

## 📌 Overview

This project is a complete **Full-Stack Student Management System**.
* **Frontend**: Built with **React** (via **Vite**), styled with **Tailwind CSS**, and uses **React-Router** for navigation.
* **Backend**: Built using **Node.js, Express.js, and PostgreSQL**.

It provides a seamless, modern UI and RESTful APIs to manage student records and their academic marks, focusing on **scalability, maintainability, and clean architecture**.

The system supports:
* Student CRUD operations via a dynamic React frontend.
* Marks management (per subject) with interactive modals.
* Real-time pagination and search filtering.
* Structured API responses and elegant toast notifications.
* Clean modular architecture on both ends of the stack.

---

## 🧠 Project Objective

The goal of this project is to demonstrate:
* Clean full-stack architecture
* Proper database normalization
* RESTful API design connected to a reactive UI
* Real-world engineering practices (e.g., modular components, layered services, validation)

---

## 🏗️ Architecture & Design

### 💻 Frontend Architecture (React + Vite)
The frontend utilizes a component-driven approach:
* **`pages/`**: Top-level route components (`StudentsPage`, `EditStudentPage`).
* **`components/`**: Reusable UI elements (`Navbar`, `StudentTable`, `Pagination`, Modals, ConfirmDialog).
* **`api/`**: Centralized Axios service files (`students.js`, `marks.js`) for smooth backend communication and environment management.
* **State Management**: React Hooks (`useState`, `useEffect`, `useCallback`) are used locally, avoiding unnecessary global state boilerplate.
* **Styling**: Tailwind CSS for rapid, responsive, and consistent UI design constraints.

### ⚙️ Backend Logical Flow (Node.js + Express)
This project follows a **Layered Modular Architecture**, combining feature-based structure (`modules/student`, `modules/marks`) with strict layered separation within each module.

#### Request Flow
`Route → Controller → Service → Repository → Database`

#### Layer Responsibilities
* **Routes (`*.routes.js`)**: Define API endpoints and forward requests to controllers.
* **Controllers (`*.controller.js`)**: Handle HTTP requests (`req`, `res`), validate input, and call the service layer.
* **Services (`*.service.js`)**: Contain core business independent of HTTP context.
* **Repositories (`*.repository.js`)**: Execute parameterized SQL queries interacting directly with PostgreSQL.
* **Utilities & Middleware**: 
  * `config/db.js` → Database connection pooling & dynamic initialization.
  * `middlewares/error.middleware.js` → Centralized JSON error handling.

---

## 🧩 Key Design Decisions

* **Separation of Concerns**: Both frontend (API layer vs UI layer) and backend (Controller vs Service vs Repository) strictly isolate responsibilities.
* **Normalized Database Schema**: Students and marks are separated into different tables (1:N relationship).
* **Responsive UI Design**: Tailwind CSS ensures the application works cleanly on varying screen sizes.
* **Pagination & Debouncing**: Implemented `LIMIT/OFFSET` pagination for optimal data fetching across large records.
* **Interactive UI Feedback**: Uses `react-hot-toast` for real-time success/error notifications on CRUD operations, alongside maximum-character inline warnings.

---

## 🗄️ Database Schema (PostgreSQL)

### 1. `students`
| Column | Type    | Description  |
| ------ | ------- | ------------ |
| id     | SERIAL  | Primary Key  |
| name   | VARCHAR | Student Name |
| email  | VARCHAR | Unique Email |
| age    | INTEGER | Student Age  |
| class  | VARCHAR | Class/Grade  |

### 2. `marks`
| Column     | Type    | Description      |
| ---------- | ------- | ---------------- |
| id         | SERIAL  | Primary Key      |
| student_id | INTEGER | FK → students.id |
| subject    | VARCHAR | Subject Name     |
| score      | INTEGER | Marks            |

* `ON DELETE CASCADE` is utilized so a student's marks are automatically removed if the student is deleted.

---

## 🔌 API Endpoints

### 👨‍🎓 Students
* `POST /students` → Create student
* `GET /students?page=&limit=&search=` → Get all students (paginated + searchable)
* `GET /students/:id` → Get student bundled with marks
* `PUT /students/:id` → Update student
* `DELETE /students/:id` → Delete student

### 📊 Marks
* `POST /marks` → Add marks
* `PUT /marks/:id` → Update marks
* `DELETE /marks/:id` → Delete marks

---

## ⚙️ Setup Instructions

### 1. Download the Project
**Setup from a ZIP file**
1. Download the source code as a `.zip` archive.
2. Extract the `.zip` file to your desired folder.
3. Open two separate terminal windows (one for the backend, one for the frontend).

---

### 2. Backend Setup
1. In your first terminal, navigate to the backend directory:
   ```bash
   cd path/to/extracted/folder/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables by creating a `.env` file in the `backend` directory:
   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=student_db
   DB_PASSWORD=yourpassword
   DB_PORT=5432
   PORT=5000
   ```
4. Start the backend Server:
   ```bash
   # Development (auto-reload)
   npm run dev
   
   # OR Production
   npm start
   ```
*(Note: Database tables `students` and `marks` will be initialized automatically on the first run!)*

---

### 3. Frontend Setup
1. In your second terminal, navigate to the frontend directory:
   ```bash
   cd path/to/extracted/folder/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

---

## 🧪 Testing APIs Manually
You can test the backend APIs independently using:
* Postman
* Thunder Client
* cURL

> The Postman collection is available in the `backend` folder as `StudentManager.postman_collection.json` for quick API testing.

---

## 📈 Future Improvements
* Input validation via Joi/Zod on the backend.
* Full Authentication & Authorization (JWT).
* Visual analytics/charts on the frontend for student performance.
* Docker support for containerized deployment.

---
## 🧠 Final Note
This project demonstrates **real-world engineering practices** by enforcing a clean, layered backend architecture paired with a fast, modern component-driven frontend interface.
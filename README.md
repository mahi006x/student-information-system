# Student Information & Management Dashboard

A full-stack **MERN (MongoDB, Express, React, Node.js)** web application built to monitor student profiles, log attendance metrics, and assess placement readiness. Designed with a modern, high-performance user interface using Vite, Material-UI (MUI), and Recharts.

---

## 🚀 Key Features

* **Real-time Analytics Dashboard:** Aggregates metrics including Total Students, unique Department Count, Average CGPA, and Placement Eligibility.
* **Full CRUD Student Records:** Modal-driven interface to register students, update academic details (with automated verification checks), and remove student records with validation prompts.
* **Smart Attendance Tracking:** Computes overall attendance averages and filters status categories (*Excellent*, *Good*, *Low*) represented by visual color levels and dynamic linear progress bars.
* **Dynamic Search & Filtering:** Filter students instantly by Student ID, Department, or Full Name.
* **Security & Configuration:** Isolated configuration keys (`.env` files) and pre-configured CORS rules for cross-origin API request validation.

---

## 🛠️ Tech Stack

* **Frontend:**
  * **React 19 & Vite** (Lightning-fast frontend toolchain)
  * **Material-UI (MUI)** (Modern component library)
  * **Axios** (Promise-based HTTP client for API interactions)
  * **Recharts** (Interactive charting framework for attendance visualization)
* **Backend:**
  * **Node.js & Express.js** (API routes & server runtime)
  * **MongoDB & Mongoose** (NoSQL document storage & schema modeling)
  * **Dotenv** (Environment isolation wrapper)

---

## 📂 Project Structure

```text
├── server/                    # Node.js/Express Backend
│   ├── models/                # Mongoose Database Schemas
│   │   └── studentModel.js
│   ├── routes/                # REST Routing Definitions
│   │   └── studentRoutes.js
│   ├── .env                   # Server Secrets (ignored by git)
│   ├── package.json           # Backend Dependencies
│   ├── seed.js                # Database Seeding Utility
│   └── server.js              # Application Entry Point
│
├── src/                       # Vite/React Frontend
│   ├── assets/                # Local Assets
│   ├── components/            # Shared Visual Components
│   ├── layouts/               # Main layout and Navbars
│   ├── pages/                 # Routing Views (Dashboard, Students, Attendance)
│   ├── routes/                # Client-side router configs
│   ├── services/              # API Client integration layer
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
│
├── .env                       # Frontend public configurations
└── package.json               # Frontend dependencies
```

---

## 📡 REST API Contract

The backend exposes a full CRUD interface on base URL `http://localhost:5000/api/students`:

| Method | Endpoint | Description | Payload Schema | Response |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/` | Fetch all student documents | *None* | `200 OK` (Array of students) |
| **GET** | `/:id` | Fetch a single student record | *None* | `200 OK` (Student Object) |
| **POST** | `/` | Register a new student | `{ studentId, name, department, year, cgpa, attendance, status }` | `201 Created` (Saved Document) |
| **PUT** | `/:id` | Update an existing student record | `{ name, department, year, cgpa, attendance, status }` | `200 OK` (Updated Document) |
| **DELETE** | `/:id` | Terminate a student record | *None* | `200 OK` (Success Message) |

---

## ⚙️ Installation & Setup

### Prerequisites
* [Node.js](https://nodejs.org/) installed on your machine.
* A running [MongoDB Local Server Instance](https://www.mongodb.com/try/download/community) (running on standard port `27017`).

---

### Step 1: Backend Setup
1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install server modules:
   ```bash
   npm install
   ```
3. Create your `.env` configuration file inside `/server`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/student_dashboard
   ```
4. Seed the database with sample student mock entries:
   ```bash
   npm run seed
   ```
5. Launch the backend engine:
   ```bash
   npm run dev
   ```

---

### Step 2: Frontend Setup
1. Navigate to the root directory:
   ```bash
   cd ..
   ```
2. Install client modules:
   ```bash
   npm install
   ```
3. Setup the public configuration parameters `.env` in the root:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend Vite Dev server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173`.

---

## 🎯 Interview Quick-Tips (Campus Placements)

* **CORS (Cross-Origin Resource Sharing):** Enabled via express-cors middleware to instruct the browser that requests from frontend domain `localhost:5173` are authorized to fetch data from backend domain `localhost:5000`.
* **Dotenv `.env` Security:** Database credentials (`MONGO_URI`) are kept on the backend `.env` which is ignored by `.gitignore`. Environment keys compiled into the Vite client bundle (prefixed with `VITE_`) are public and readable by anyone inspecting browser source code.
* **Axios vs Fetch:** Axios rejects promises automatically for non-2xx status codes (such as `400 Bad Request` or `500 Server Error`), enabling elegant standard `try/catch` block patterns in client code, whereas browser standard Fetch resolves normally and requires manual assertions on `response.ok`.

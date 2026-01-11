
# **AgroDesk / AgroTrack Farm Management System**

AgroDesk (frontend) and AgroTrack (backend) is a full-stack farm management application designed to help farmers manage crops, livestock, schedules, and analytics. The system includes authentication, dashboards, dynamic routing, and a user-friendly interface.

---

## **Table of Contents**

1. [Project Overview](#project-overview)
2. [Frontend (AgroDesk)](#frontend-agrodesk)

   * [Tech Stack](#tech-stack)
   * [Setup](#setup-frontend)
   * [Features](#features-frontend)
3. [Backend (AgroTrack API)](#backend-agrotrack-api)

   * [Tech Stack](#tech-stack-backend)
   * [Setup](#setup-backend)
   * [Features](#features-backend)
4. [App Features](#app-features)
5. [Environment Variables](#environment-variables)
6. [Folder Structure](#folder-structure)
7. [Contributing](#contributing)
8. [License](#license)

---

## **Project Overview**

AgroDesk / AgroTrack is a modern web application for farm management. The app allows:

* Managing crops, livestock, poultry, and pastures
* Tracking farm schedules, tasks, and productivity
* Viewing dashboards and analytics for yield and expenses
* Managing users and access with authentication and protected routes

---

## **Frontend (AgroDesk)**

### **Tech Stack**

* React 18+ with **Vite**
* React Router 6+
* Tailwind CSS for styling
* Framer Motion for animations
* Axios for API requests

### **Setup (Frontend)**

1. Clone the repo:

```bash
git clone <repo-url>
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file at the root of frontend:

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

### **Features (Frontend)**

* Landing page with authentication (login/register)
* Dynamic redirect if the user is authenticated
* Protected dashboard route (`/dashboard`)
* Navbar with dynamic user initials avatar
* Floating animated background elements
* Farm management dashboards for crops, livestock, and schedules
* Responsive design with mobile-friendly sidebar and search
* Error pages for 404 / 500 with dynamic messages

---

## **Backend (AgroTrack API)**

### **Tech Stack**

* Node.js with Express
* MongoDB / Mongoose
* JWT Authentication
* Bcrypt for password hashing
* Dotenv for environment variables

### **Setup (Backend)**

1. Navigate to backend:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file at backend root:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/agrotrack
JWT_SECRET=your_secret_key
```

4. Run the server:

```bash
npm run dev
```

5. API will be available at [http://localhost:4000/api](http://localhost:4000/api)

---

### **Features (Backend)**

* User authentication and JWT-based sessions
* CRUD operations for crops, livestock, poultry, and fields
* Scheduling and farm tasks management
* Real-time dashboard analytics endpoints
* Validation and conflict checks for scheduling
* Protected routes for authenticated users
* Dynamic error handling

---

## **App Features (Full Stack)**

* Full authentication flow (register/login)
* Dashboard with real-time data for farms
* Protected routes and redirect logic
* User profile with dynamic initials avatar
* Animations with Framer Motion
* Error pages for invalid routes or server issues
* Responsive design for desktop and mobile
* CRUD functionality for all farm entities

---

## **Environment Variables**

### **Frontend (`.env`)**

```
VITE_API_BASE_URL=http://localhost:4000/api
```

### **Backend (`.env`)**

```
PORT=4000
MONGO_URI=mongodb://localhost:27017/agrotrack
JWT_SECRET=your_secret_key
```

---

## **Folder Structure (Example)**

```
frontend/
├─ src/
│  ├─ components/
│  ├─ layouts/
│  ├─ pages/
│  ├─ api/
│  └─ index.jsx
backend/
├─ controllers/
├─ models/
├─ routes/
├─ middleware/
├─ server.js
└─ config/
```

---

## **Contributing**

1. Fork the repository
2. Create a branch (`git checkout -b feature/xyz`)
3. Make your changes
4. Commit changes (`git commit -m "Add feature xyz"`)
5. Push (`git push origin feature/xyz`)
6. Open a pull request


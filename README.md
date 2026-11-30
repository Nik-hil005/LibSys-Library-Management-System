# 📚 Library Management System (MERN Stack)

![MERN Stack](https://img.shields.io/badge/MERN-Full%20Stack-blue)
![License](https://img.shields.io/badge/License-ISC-green)

A complete, role-based full-stack **Library Management System** built with **MongoDB**, **Express.js**, **React.js**, and **Node.js**. The application digitizes book catalog management, genre organization, student borrowing/return workflows, fine calculation, and role-based administration across **Admin**, **Librarian**, and **Student (`user`)** actors.

## 🌐 Live Deployment

- **Frontend (Netlify):** https://libsyst.netlify.app/
- **Backend API (Render):** https://libsys-library-management-system.onrender.com/

### Deployment Stack
- Frontend hosting: Netlify
- Backend hosting: Render
- Database hosting: MongoDB Atlas

---

## A. Problem Statement

Traditional college and institutional libraries often rely on manual registers, spreadsheets, or fragmented desktop tools to track book inventory, student memberships, issue/return dates, and overdue fines. This leads to:

- **Inventory inaccuracies:** Difficulty knowing how many copies of a book are currently available versus issued.
- **Slow issue/return workflows:** Manual verification of student eligibility, borrowing limits, and return dates creates queues and human errors.
- **Lack of transparency for students:** Students cannot easily browse available books by genre, check real-time availability, or track their due dates and fines online.
- **Weak access control:** Without clear role separation, administrative actions (like onboarding librarians) and daily circulation tasks (like approving book issues and returns) are hard to audit.

### Target Users & Real-World Use Case
- **College / University Students:** Browse the catalog, search by genre/title, request books, track borrowed books, and submit return requests.
- **Librarians:** Maintain the book catalog (add, edit, delete books with cover images), approve issue/return requests, and monitor currently issued books.
- **Library Administrators:** Manage user accounts, onboard librarians, and oversee system-wide library analytics.

### Why This Application Is Needed
A centralized web application with role-based access control (RBAC) streamlines daily library operations, prevents over-borrowing, automates overdue fine calculations, and gives students 24/7 visibility into the library catalog.

---

## B. Solution & Technology Stack

### Proposed Solution
The **Library Management System** provides a unified RESTful backend (Node.js + Express + MongoDB) paired with a responsive React single-page application (Vite + React Router + Bootstrap). Authentication is handled via **JSON Web Tokens (JWT)** and **`bcryptjs`** password hashing, with route-level middleware enforcing actor permissions (`admin`, `librarian`, `user`).

### Implemented Features
- **Authentication & Security:** JWT-based login, `bcryptjs` password hashing (10 salt rounds), role-based route protection (`userAuth`, `checkRole`), and OTP-based password reset via Nodemailer.
- **Student Streams & Registration:** Students register with `name`, `email`, `password`, `stream` (`B.Tech`, `BA`, `BBA`, `LLB`, `B.Com`), and `year`.
- **Book & Genre Management:** Add, view, update, and delete books with local cover image uploads (`multer` disk storage served statically from `/uploads`), automatic genre aggregation from book categories, and duplicate-ISBN prevention.
- **Borrow & Return Workflow:** Students can request book issues (capped at 4 active issued books) and submit return requests; librarians approve requests, decrement/increment `availableCopies`, and calculate overdue fines automatically.
- **Homepage Caching & Analytics:** In-memory caching (`homeData`) for fast homepage stats (total books, total categories, active students, top genres, new arrivals) and role-specific dashboards with Chart.js visualizations.

### Technology Stack

| Layer | Technologies & Libraries | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite 6, React Router v7 | Component-based SPA and client-side routing |
| **UI & Forms** | Bootstrap 5, React Bootstrap, React Hook Form, React Toastify, React Icons, Framer Motion, Chart.js | Responsive UI, form validation, toast alerts, animations, and dashboard charts |
| **HTTP Client** | Axios | Communicating with backend REST APIs |
| **Backend** | Node.js, Express 4 | RESTful API server, middleware pipeline, and static file serving (`/uploads`) |
| **Database** | MongoDB, Mongoose 8 | Schema modeling (`User`, `Book`, `Borrow`, `Otp`, `Contact`) and queries |
| **Auth & Security** | `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv` | Stateless JWT authentication, password hashing, CORS policy, env config |
| **File Uploads & Email** | `multer` (local disk storage), `nodemailer` | Local book cover image uploads and OTP password-reset emails |

---

## C. How to Run the Application

### 1. Prerequisites
Ensure the following are installed on your machine:
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (local MongoDB Community Server running on `127.0.0.1:27017`, or a MongoDB Atlas URI)
- **Git**

### 2. Clone the Repository
```bash
git clone <your-repository-url>
cd Library-Management-main
```

### 3. Install Dependencies
Install packages for both the backend and frontend:

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Configure Environment Variables

Create `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/library-management
JWT_SECRET=<your_random_jwt_secret_key>
```
*(Note: Book cover uploads use local disk storage in `backend/uploads/books/` and static assets in `frontend/public/images/books/`, so Cloudinary credentials are not needed. `EMAIL_USER` and `EMAIL_PASS` are only needed if enabling OTP forgot-password emails.)*

Create `frontend/.env`:
```env
VITE_BACKEND_URL=http://localhost:5000/
```

### 5. Database Setup
1. Start your local MongoDB service (`mongod` listening on `127.0.0.1:27017`).
2. Mongoose automatically creates the `library-management` database and collections (`users`, `books`, `borrowedbooks`, `otps`, `contacts`) when the backend connects.

### 6. Run the Application
Open two terminals:

**Terminal 1 — Backend (Port `5000`):**
```bash
cd backend
npm start
```

**Terminal 2 — Frontend (Port `5173`):**
```bash
cd frontend
npm run dev
```

### 7. Application Access URLs (Local Host)
- **Frontend App:** `http://localhost:5173`
- **Backend API:** `http://localhost:5000`
- **Admin / Librarian Login Page:** `http://localhost:5173/admin-login`
- **Student Login / Register:** `http://localhost:5173/login` and `http://localhost:5173/register`

### Default System Accounts

**Staff**

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| Admin | Library Admin | `admin@library.local` | `admin123` |
| Librarian | Head Librarian | `librarian@library.local` | `librarian123` |

**Registered Students**

| Name | Email | Password |
| :--- | :--- | :--- |
| Nikhil Joshi | `nikhil.joshi@college.edu` | `student123` |
| Arjun Mehta | `arjun.mehta@college.edu` | `student123` |
| Sneha Kapoor | `sneha.kapoor@college.edu` | `student123` |
| Dhruv Rawal | `dhruv.rawal@college.edu` | `student123` |
| Ishaan Desai | `ishaan.desai@college.edu` | `student123` |
| Tanvi Bhatt | `tanvi.bhatt@college.edu` | `student123` |

---

## D. Actors / User Roles

| Actor | Role Value | Responsibilities & Permissions |
| :--- | :--- | :--- |
| **Public Visitor** | *Unauthenticated* | View homepage stats, browse books and genres, view single book details, submit contact inquiries, register as a student, and reset forgotten passwords via OTP. |
| **Student** | `user` | Log in, view personal profile and borrowed books, request to borrow available books (max 4 active), request book returns, and return books. |
| **Librarian** | `librarian` | Log in via Admin/Librarian portal, add/edit/delete books (including local cover image uploads), view all issued books, view issue/return requests, and approve issue & return requests. |
| **Admin** | `admin` | Full oversight of users and borrowed books, add/edit/delete books, and create/onboard new `librarian` accounts. |

---

## E. Actor-Wise API Documentation

> **Base URL:** `http://localhost:5000`  
> **Auth Header (for protected routes):** `Authorization: Bearer <jwt_token>`

---

### 1. Public / Shared Endpoints (Unauthenticated)

| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health check (`API is running...`) | None |
| `GET` | `/home` | Fetch homepage stats, top 4 genres, and 4 latest books | None |
| `GET` | `/books` | Fetch all books with uploader details | None |
| `GET` | `/books/new` | Fetch latest books | None |
| `GET` | `/books/:id` | Fetch details for a single book by ID | None |
| `POST` | `/users/contact` | Submit a contact-us message | None |
| `POST` | `/users/forgot-password` | Send a 6-digit OTP to the user's email | None |
| `POST` | `/users/verify-otp` | Verify the password-reset OTP | None |
| `POST` | `/users/reset-password` | Update password after OTP verification | None |

**Example Request:** `GET /home`

**Example Response (`200 OK`):**
```json
{
  "error": false,
  "message": "Homepage data fetched successfully",
  "stats": {
    "totalBooks": 28,
    "totalCategories": 8,
    "totalActiveStudents": 1
  },
  "categories": [
    {
      "category": "Fantasy",
      "count": 8,
      "coverImage": "/images/books/10572.jpg"
    }
  ],
  "newArrivals": [
    {
      "_id": "674...",
      "title": "1984",
      "author": "George Orwell",
      "category": "Classic",
      "coverImage": "/images/books/61439040.jpg"
    }
  ]
}
```

---

### 2. Actor: Student (`role: "user"`)

| Method | Endpoint | Description | Auth / Role |
| :--- | :--- | :--- | :--- |
| `POST` | `/users/register` | Register a new student account | None |
| `POST` | `/users/login` | Log in and receive a JWT token | None |
| `GET` | `/users/profile` | View logged-in student profile | `Bearer Token` (`user`) |
| `GET` | `/books/issued` | View books currently issued/borrowed by the student | `Bearer Token` (`user`) |
| `POST` | `/books/borrow/request-issue/:bookid` | Request to issue a book | `Bearer Token` (`user`) |
| `PUT` | `/books/returnrequest/:id` | Submit a return request for an issued borrow record | `Bearer Token` (`user`) |
| `PUT` | `/books/return/:id` | Return a borrowed book | `Bearer Token` (`user`) |

**Example Request:** `POST /users/register`
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@college.edu",
  "password": "password123",
  "stream": "B.Tech",
  "year": 2025,
  "role": "user"
}
```

**Example Response (`201 Created`):**
```json
{
  "message": "User registered successfully"
}
```

**Example Request:** `POST /books/borrow/request-issue/674a1b2c3d4e5f6789012345`  
*(Headers: `Authorization: Bearer <student_jwt_token>`)*

**Example Response (`201 Created`):**
```json
{
  "message": "Book issue request submitted",
  "borrow": {
    "_id": "674a...",
    "bookId": "674a1b2c3d4e5f6789012345",
    "userId": "674a...",
    "status": "Requested",
    "dueDate": "2026-12-14T15:36:24.523Z"
  }
}
```

---

### 3. Actor: Librarian (`role: "librarian"`)

| Method | Endpoint | Description | Auth / Role |
| :--- | :--- | :--- | :--- |
| `POST` | `/admin/login` | Log in to the Librarian/Admin portal | None |
| `GET` | `/librarian/books` | List all books in the catalog | `Bearer Token` (`admin`, `librarian`) |
| `POST` | `/librarian/books` | Add a new book (`multipart/form-data` with optional `coverImage`) | `Bearer Token` (`admin`, `librarian`) |
| `PUT` | `/librarian/books/:id` | Update an existing book's details | `Bearer Token` (`admin`, `librarian`) |
| `DELETE` | `/librarian/books/:id` | Delete a book and its local cover image | `Bearer Token` (`admin`, `librarian`) |
| `GET` | `/librarian/bookissued` | View all currently issued books | `Bearer Token` (`admin`, `librarian`) |
| `GET` | `/librarian/issuerequest` | View pending student borrow requests | `Bearer Token` (`librarian`) |
| `PUT` | `/librarian/approverequest/:id` | Approve a student's book issue request | `Bearer Token` (`librarian`) |
| `GET` | `/librarian/returnrequest` | View pending student return requests | `Bearer Token` (`librarian`) |
| `PUT` | `/librarian/approvereturnrequest/:id` | Approve a return request and calculate fines | `Bearer Token` (`librarian`) |

**Example Request:** `POST /librarian/books`  
*(Headers: `Authorization: Bearer <librarian_jwt_token>`, `Content-Type: multipart/form-data`)*
```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "category": "Science",
  "isbn": "978-0132350884",
  "totalCopies": 5,
  "price": 550,
  "description": "A Handbook of Agile Software Craftsmanship",
  "coverImage": "<image_file>"
}
```

**Example Response (`201 Created`):**
```json
{
  "error": false,
  "message": "Book added successfully",
  "book": {
    "_id": "674b...",
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "category": "Science",
    "isbn": "978-0132350884",
    "availableCopies": 5,
    "totalCopies": 5,
    "coverImage": "http://localhost:5000/uploads/books/1732981234567-clean-code.jpg"
  }
}
```

**Example Request:** `DELETE /librarian/books/674b...`  
*(Headers: `Authorization: Bearer <librarian_jwt_token>`)*

**Example Response (`200 OK`):**
```json
{
  "error": false,
  "message": "Book Deleted Successfully",
  "deletedBookId": "674b..."
}
```

---

### 4. Actor: Admin (`role: "admin"`)

| Method | Endpoint | Description | Auth / Role |
| :--- | :--- | :--- | :--- |
| `POST` | `/admin/login` | Log in as Admin and receive JWT token | None |
| `POST` | `/admin/addlibrarian` | Create a new Librarian account | `Bearer Token` (`admin`) |
| `GET` | `/users` | List all registered users (passwords excluded) | None |
| `GET` | `/librarian/books` | List all books | `Bearer Token` (`admin`, `librarian`) |
| `POST` | `/librarian/books` | Add a new book | `Bearer Token` (`admin`, `librarian`) |
| `PUT` | `/librarian/books/:id` | Update a book | `Bearer Token` (`admin`, `librarian`) |
| `DELETE` | `/librarian/books/:id` | Delete a book | `Bearer Token` (`admin`, `librarian`) |
| `GET` | `/librarian/bookissued` | View all issued books across the library | `Bearer Token` (`admin`, `librarian`) |

**Example Request:** `POST /admin/addlibrarian`  
*(Headers: `Authorization: Bearer <admin_jwt_token>`)*
```json
{
  "name": "Priya Verma",
  "email": "priya.librarian@library.local",
  "password": "libpassword123",
  "role": "librarian"
}
```

**Example Response (`201 Created`):**
```json
{
  "error": false,
  "message": "Librarian added successfully"
}
```

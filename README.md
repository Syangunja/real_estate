# Buyer Portal - Real Estate Assessment

A full-stack web application for managing favourite properties. Built as a take-home assessment demonstrating authentication, database design, and CRUD operations.

---

## How to Run the App

### Prerequisites
- Node.js 18+ installed
- PostgreSQL running 

### Quick Start

```bash
# 1. Start PostgreSQL 
cd backend

# 2. Setup Backend
cd backend
cp .env    # Or use the existing .env
npm install
npm run dev             # Runs on http://localhost:3000

# 3. Setup Frontend (new terminal)
cd frontend
npm install
npm run dev             # Runs on http://localhost:5173
```


Access the app at **http://localhost:5173**

---

## Architecture

### Backend Stack
| Technology | Purpose |
|------------|---------|
| Express.js | Web server |
| PostgreSQL | Database |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT authentication |
| cookie-parser | httpOnly cookie handling |

### Frontend Stack
| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| React Router | Navigation |
| Fetch API | HTTP requests |

---

## Project Structure

```
real_estate_buyer-portal/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js           # Prisma client
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── favourite.controller.js
│   │   ├── middleware/
│   │   │   └── auth.js         # JWT verification
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── favourite.routes.js
│   │   └── index.js            # Express entry
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
└── README.md
```

---

## Security Features

| Feature | Implementation |
|---------|----------------|
| **Password Storage** | Hashed with bcryptjs (10 salt rounds) |
| **Token Storage** | httpOnly, secure, sameSite cookies |
| **Auth Middleware** | JWT verification on protected routes |
| **Input Validation** | Required field checks, password length |
| **Error Handling** | Generic messages (no user enumeration) |

---

## API Endpoints

### Authentication

| Method | Endpoint | Protected | Description |
|--------|----------|-----------|-------------|
| POST | `/api/auth/register` | No | Create new user |
| POST | `/api/auth/login` | No | Login user |
| GET | `/api/auth/me` | Yes | Get current user |
| POST | `/api/auth/logout` | Yes | Logout user |

### Favourites

| Method | Endpoint | Protected | Description |
|--------|----------|-----------|-------------|
| GET | `/api/favourites` | Yes | Get my favourites |
| POST | `/api/favourites` | Yes | Add to favourites |
| DELETE | `/api/favourites/:id` | Yes | Remove from favourites |

---

## Notes

- JWT expires in 7 days (configurable via `JWT_EXPIRES_IN`)
- Database uses UUID for IDs (more secure than auto-increment)
- Cascade delete removes favourites when user is deleted
- Frontend uses Fetch API (no axios dependency needed)

---

## Author

Built for the Buyer Portal assessment.

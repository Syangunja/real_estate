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
│   │   │   ├── Signup.jsx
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

## Example Flows
 
### Flow 1 — Sign Up and Explore
 
1. Open **http://localhost:5173** in your browser
2. You will be redirected to `/login`
3. Click **"Don't have an account? Sign up"**
4. Fill in your name, email, and password (min 6 characters) and click **Sign Up**
5. You are automatically logged in and redirected to the dashboard
6. Your name and email are displayed at the top of the dashboard
 
---
 
### Flow 2 — Add a Property to Favourites
 
1. Log in and go to the dashboard
2. In the input field, type a property ID (e.g., `prop_101`)
3. Click **"Add to Favourites"**
4. A success message appears and the property ID shows up in your favourites list
5. Try adding the same property again — you will get an error: `Property is already in favourites`
 
---
 
### Flow 3 — Remove a Property from Favourites
 
1. On the dashboard, find any property in your favourites list
2. Click the **"Remove"** button next to it
3. A success message appears and the property is removed from your list
 
---
 
### Flow 4 — Login with Existing Account
 
1. Go to **http://localhost:5173/login**
2. Enter your registered email and password
3. Click **Sign In**
4. You are redirected to the dashboard where your favourites are loaded automatically
5. Your session persists for 7 days via a secure httpOnly cookie — refreshing the page keeps you logged in
 
---
 
### Flow 5 — Logout
 
1. Click the **Logout** button in the navbar
2. Your session cookie is cleared
3. You are redirected back to the login page
4. Trying to access `/dashboard` directly will redirect you to `/login`

---

## Notes

- JWT expires in 7 days (configurable via `JWT_EXPIRES_IN`)
- Database uses UUID for IDs (more secure than auto-increment)
- Cascade delete removes favourites when user is deleted
- Frontend uses Fetch API (no axios dependency needed)

---

## Author

Built for the Buyer Portal assessment.

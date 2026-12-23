# SpendSmart – Personal Expense Tracker (MERN)

SpendSmart is a full-stack personal finance application built with MongoDB, Express.js, React.js and Node.js. Users can register/login, record income and expenses, review a dashboard, search/filter transactions, and set monthly category budgets.

## Features
- JWT authentication with bcrypt password hashing
- Create, read, update and delete transactions
- Income/expense categorization and date tracking
- Dashboard totals and category spending chart
- Search and filter transaction history
- Monthly budgets with spending progress
- Input validation, API error handling, Helmet, CORS and rate limiting
- Responsive layout for desktop and mobile

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas database

## Setup

### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and configure `MONGODB_URI` and a strong `JWT_SECRET`.
```bash
npm run dev
```
API runs at `http://localhost:5000` by default.

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL (normally `http://localhost:5173`). If the API is hosted elsewhere, create `client/.env` with `VITE_API_URL=http://localhost:5000/api`.

## API routes
All protected routes require `Authorization: Bearer <token>`.

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/health` | API health check |
| GET | `/api/transactions` | List transactions (optional `type`, `category`, `from`, `to`, `search`) |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| GET | `/api/budgets?month=12&year=2026` | List monthly budgets with amount spent |
| POST | `/api/budgets` | Create/update category budget |

## Project structure
```text
spendsmart-mern/
├── client/
│   └── src/
│       ├── components/   # Sidebar and transaction modal
│       ├── context/      # Authentication state
│       ├── pages/        # Authentication and dashboard screens
│       ├── services/     # Axios API client
│       ├── App.jsx
│       └── styles.css
├── server/
│   └── src/
│       ├── config/       # MongoDB connection
│       ├── controllers/  # Business logic
│       ├── middleware/   # JWT auth and error handling
│       ├── models/       # Mongoose schemas
│       ├── routes/       # Express routes
│       └── server.js
└── README.md
```

## Notes
- Each transaction and budget is scoped to the authenticated user on the server.
- Currency display is Indian Rupees (INR); amounts are stored as numeric values.
- The dashboard totals are calculated from the user's transactions. The transaction list is capped at the latest 500 records in this starter implementation.
- Before deploying, use a strong secret, configure production CORS origins, enable HTTPS, and add automated tests.

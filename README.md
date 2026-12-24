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

## Screenshots and Demo

## Application Screenshots

### Login and Registration
![Login and Registration](image-1.png)

### Expense Dashboard
![Expense Dashboard](image-2.png)

### Add Transaction
![Add Transaction](image-3.png)

### Transaction History
![Transaction History](image-4.png)

### Monthly Budgets
![Monthly Budgets](image-5.png)

**Demo Video:** [Add your Google Drive demo video link here]

## Testing

The following workflows were manually tested:
- User registration and login
- Adding a transaction successfully
- Transaction amount validation (rejecting amounts with more than two decimal places)
- Backend and MongoDB connectivity

Automated tests are not currently configured.

## Known Limitations

- Automated test coverage is not currently included.
- The application requires a running MongoDB database.
- Transaction history is limited to the latest 500 records.
- A publicly hosted live demo is not currently available.

## AI Development Tool Usage – Code0

Code0, a VS Code extension, was used during development for the following activities:

1. **Codebase Exploration:** Analysed the existing frontend and backend architecture.
2. **Authentication Review:** Explored the registration, login and JWT authentication flow.
3. **Validation Audit:** Reviewed transaction validation and identified areas for improvement.
4. **Validation Enhancement:** Assisted in implementing category length, amount precision and date validation.
5. **Syntax Verification:** Checked the updated transaction controller for JavaScript syntax errors.

The suggested changes were reviewed, and the application was independently verified through manual testing.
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

Code0, a VS Code extension, was used during the development and improvement of SpendSmart for the following activities.

### 1. Codebase Exploration
- **How Code0 helped:** Analysed the frontend and backend structure and explained how React, Express and MongoDB interact.
- **Independent verification:** Reviewed the project folders and relevant source files in VS Code.
- **Outcome:** Gained a clearer understanding of the existing application architecture.

### 2. Authentication Flow Analysis
- **How Code0 helped:** Explained the registration and login flow, bcrypt password hashing and JWT-based authentication.
- **Independent verification:** Reviewed the authentication context, backend routes and JWT middleware.
- **Outcome:** Better understood how user authentication and protected API routes work.

### 3. Transaction Validation Audit
- **How Code0 helped:** Reviewed the transaction controller and identified improvements for category length, amount precision and date validation.
- **Independent verification:** Examined the proposed validation conditions against the existing Mongoose model and application requirements.
- **Outcome:** Identified specific validation improvements for more reliable transaction input handling.

### 4. Transaction Validation Enhancement
- **How Code0 helped:** Assisted in implementing category length validation, two-decimal amount validation and strict date validation, including leap-year handling.
- **Independent verification:** Reviewed the updated controller and manually tested transaction creation and rejection of amounts with more than two decimal places.
- **Outcome:** Improved server-side transaction input validation.

### 5. Syntax Verification
- **How Code0 helped:** Assisted in checking the updated transaction controller for JavaScript syntax errors.
- **Independent verification:** Reviewed the command output from Node.js syntax checking.
- **Outcome:** The updated controller passed the syntax check.

Code0 was used as a development assistant. Its suggestions and changes were reviewed, and application behaviour was independently checked through manual testing.
# AI Powered Finance Advisor

A visually stunning, full-stack personal finance application with a premium dark-themed glassmorphic UI.

## Features
- Complete Authentication (JWT-based)
- Real-time Dashboard with simulated dynamic data
- Beautiful Recharts integration (Pie and Line charts)
- Simulated AI Chatbot for financial advice using a rule-based engine
- Goal tracking module with animated progress bars
- Highly polished Dark UI and Framer Motion micro-interactions

## Tech Stack
- Frontend: React JS, Vite, Tailwind CSS, Lucide Icons, Framer Motion, Recharts
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt

## Setup & Running the Project

### 1. Backend Setup
1. Navigate to backend: `cd backend`
2. Ensure you have Node installed (or `nvm use` a valid version).
3. If node is missing on the environment, you must install it first.
4. Run `npm install`
5. Create a Local MongoDB instance (default connects to `mongodb://localhost:27017/financeai`).
6. Run `npm run seed` to insert mock users and transactions.
7. Run `npm run dev` to start the Node server on port 5000.

### 2. Frontend Setup
1. Navigate to frontend: `cd frontend`
2. Run `npm install`
3. Run `npm run dev`
4. Access the site at `http://localhost:3000`

> **Note:** Included mock code handles data conditionally if the backend is not actively running (fallbacks are placed in Axios calls in frontend components for demonstration purposes).

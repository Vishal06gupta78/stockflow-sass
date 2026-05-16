# StockFlow MVP

A minimal SaaS Inventory Management System built in ~6 hours.

## Tech Stack
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT Auth
- **Frontend:** React SPA, React Router, inline CSS
- **Auth:** JWT + bcrypt

## Quick Start

### 1. Start MongoDB
Make sure MongoDB is running locally on port 27017, or set `MONGODB_URI` in `.env`.

### 2. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Backend runs on `http://localhost:5000`

### 3. Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

## Features
- Sign up / Log in with email + password
- Organization-scoped multi-tenancy (one org per user in MVP)
- Product CRUD (Name, SKU, Qty, Prices, Low Stock Threshold)
- Inline stock adjustment (+/- N units)
- Dashboard with total products, total stock, and low-stock alerts
- Global default low-stock threshold setting
- All data scoped by organization (no cross-tenant leaks)

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Create account + org |
| POST | /api/auth/login | Login |
| GET | /api/products | List org products |
| POST | /api/products | Create product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| PATCH | /api/products/:id/adjust | Adjust stock |
| GET | /api/dashboard | Dashboard stats |
| GET | /api/settings | Get settings |
| PUT | /api/settings | Update settings |

## Notes
- Password reset is out of scope for MVP (manual DB reset if needed).
- No email notifications, no multi-user invites, no billing.
- Mobile responsiveness is optional; desktop-first.

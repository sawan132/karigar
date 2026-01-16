# Karigar Two-App Architecture

## Overview
Complete MERN stack marketplace with **two separate React applications** for security and scalability:
1. **User App (frontend)**: Customer and Worker interfaces
2. **Admin App (admin-app)**: Admin-only management interface

This separation ensures user activities and admin activities are completely isolated for maximum security.

---

## 1. Application Structure

```
Karigar/
├── backend/              # Node.js/Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/             # User App (Customer & Worker)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth/
│   │   │   │   ├── RoleSelection.tsx
│   │   │   │   ├── CustomerLogin.tsx
│   │   │   │   ├── CustomerRegister.tsx
│   │   │   │   ├── WorkerLogin.tsx
│   │   │   │   └── WorkerRegister.tsx
│   │   │   ├── Customer/
│   │   │   │   └── Dashboard.tsx
│   │   │   └── Worker/
│   │   │       └── Dashboard.tsx
│   │   ├── components/
│   │   ├── context/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
└── admin-app/            # Admin App (Admin Only)
    ├── src/
    │   ├── pages/
    │   │   ├── AdminLogin.tsx
    │   │   └── AdminDashboard.tsx
    │   ├── components/
    │   ├── context/
    │   ├── services/
    │   ├── types/
    │   ├── utils/
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    ├── vite.config.ts
    └── tailwind.config.js
```

---

## 2. User App (frontend) - Customers & Workers

### 2.1 Role Selection
**Route**: `/`

Users select their role on first screen:
- I need Workers (Customer)
- I'm a Worker (Construction Worker)

### 2.2 Customer Features

**Registration**: `/customer/register`
- Email, password, phone, address
- User type: "customer"
- Creates User & Customer documents in MongoDB

**Login**: `/customer/login`
- Email & password authentication
- JWT token generation

**Dashboard**: `/customer/dashboard` (Protected)
- Post new jobs
- Search workers nearby (geolocation)
- View worker profiles & ratings
- Manage active jobs
- Job history
- Messages/chat with workers

### 2.3 Worker Features

**Registration**: `/worker/register`
- Email, password, phone, location
- User type: "worker"
- Creates User & Worker documents in MongoDB

**Login**: `/worker/login`
- Email & password authentication
- JWT token generation

**Dashboard**: `/worker/dashboard` (Protected)
- Browse available jobs nearby
- Search & filter jobs
- Apply to jobs
- Manage applications
- Upload verification documents (Aadhaar, DL, Voter Card)
- View verification status
- Active contracts
- Earnings & payments
- Messages with customers

### 2.4 Authentication Flow
```
User visits http://localhost:5173
    ↓
Role Selection Page
    ↓
├─→ Customer Path:
│   ├─ Login/Register → Customer Dashboard
│   └─ JWT Token stored in localStorage
│
└─→ Worker Path:
    ├─ Login/Register → Worker Dashboard
    └─ JWT Token stored in localStorage
```

### 2.5 Tech Stack
- **Framework**: React 19 + TypeScript
- **Build**: Vite 7
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP**: Axios
- **State**: Context API + localStorage
- **Port**: 5173

---

## 3. Admin App (admin-app) - Admin Management

### 3.1 Admin Login
**Route**: `/login`
- Email & password (Admin credentials only)
- No registration option
- JWT token generation & storage
- Separate storage key: `adminToken`

### 3.2 Admin Dashboard
**Route**: `/dashboard` (Protected)

#### User Management
- View all users (customers & workers)
- User statistics
- Block/unblock users
- Delete users
- User activity logs

#### Worker Management
- View worker profiles
- Worker ratings & reviews
- Skills & certifications
- Service radius & availability
- Worker statistics

#### Document Verification
- Pending document queue
- Aadhaar, Driving License, Voter Card verification
- OCR extracted data review
- Approve/reject documents
- View verification history

#### Job Management
- View all job postings
- Job status tracking
- Job statistics
- Delete/flag inappropriate jobs
- Job category management

#### Transaction Management
- Payment tracking
- Transaction history
- Refund management
- Payment method tracking
- Financial reports

#### Dispute Resolution
- Open disputes list
- Customer vs Worker disputes
- Resolution history
- Refund processing

#### Reports & Analytics
- Platform statistics
- User growth charts
- Revenue reports
- Job completion rates
- Worker performance metrics

#### Settings
- Platform configuration
- Permission management
- Super admin vs Moderator roles
- Activity logs

### 3.3 Authentication Flow
```
Admin visits http://localhost:5174
    ↓
Admin Login Page (/login)
    ↓
Email & Password ✓
    ↓
JWT Token stored (adminToken)
    ↓
Admin Dashboard (/dashboard)
    ↓
Protected routes - All other routes require authentication
```

### 3.4 Tech Stack
- **Framework**: React 19 + TypeScript
- **Build**: Vite 7
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP**: Axios
- **State**: Context API + localStorage
- **Port**: 5174

---

## 4. Backend API Integration

### 4.1 Shared Endpoints

#### Authentication
```
POST /api/auth/register          (Customer/Worker only)
POST /api/auth/login             (All users)
GET  /api/auth/me                (Protected)
PUT  /api/auth/update-profile    (Protected)
POST /api/auth/change-password   (Protected)
POST /api/auth/logout            (Protected)
```

#### User-Specific
```
GET  /api/jobs                   (All)
POST /api/jobs                   (Customer only)
GET  /api/workers                (All)
GET  /api/workers/nearby         (All)
```

### 4.2 Admin-Only Endpoints
```
GET    /api/admin/users          (Admin only)
POST   /api/admin/users/:id/block (Admin only)
GET    /api/admin/workers        (Admin only)
GET    /api/documents/admin/pending (Admin only)
POST   /api/documents/admin/approve/:id (Admin only)
POST   /api/documents/admin/reject/:id (Admin only)
GET    /api/admin/jobs           (Admin only)
GET    /api/admin/transactions   (Admin only)
GET    /api/admin/disputes       (Admin only)
GET    /api/admin/stats          (Admin only)
```

---

## 5. Security Architecture

### 5.1 Token Management
- **User App**: Token key = `authToken`, stored in `localStorage`
- **Admin App**: Token key = `adminToken`, stored in `localStorage`
- **Backend Validation**: Authorization header: `Bearer {token}`
- **Token Expiration**: 7 days (configurable)

### 5.2 Route Protection
- User App routes protected by `PrivateRoute` component
- Admin App routes protected by `ProtectedRoute` component
- Automatic redirect on token expiration
- Role-based access control on backend

### 5.3 Separation of Concerns
- **User App** (`frontend/`): Only has customer & worker features
- **Admin App** (`admin-app/`): Only has admin features
- No cross-app access - separate login systems
- Separate API token storage

### 5.4 Interceptors
- Request: Automatically inject appropriate token
- Response: Handle 401 (unauthorized) → redirect to login
- Error handling: Display user-friendly messages

---

## 6. Running the Applications

### Backend
```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:5000
```

### User App
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### Admin App
```bash
cd admin-app
npm install
npm run dev
# Runs on http://localhost:5174
```

### All three apps running simultaneously:
- Backend API: http://localhost:5000
- User App: http://localhost:5173
- Admin App: http://localhost:5174

---

## 7. Development Phases

**Phase 1**: ✅ Setup & Architecture
- Backend: Express, MongoDB, JWT auth
- Frontend: Vite, React Router, Context API
- Admin-app: Separate React app setup

**Phase 2**: 🔄 Authentication (Current)
- Login/Register for Customer & Worker (frontend)
- Admin Login (admin-app)
- OCR Document Verification

**Phase 3**: Job Management
- Customer: Create, edit, delete jobs
- Worker: Browse, apply, manage applications
- Admin: View, moderate, delete jobs

**Phase 4**: Worker Verification
- Document upload & OCR
- Admin approval/rejection workflow
- Verification status tracking

**Phase 5**: Messaging System
- Customer-Worker messaging
- Real-time chat (Socket.io)
- Message history

**Phase 6**: Payments
- Stripe/Razorpay integration
- Transaction tracking
- Admin refund management

**Phase 7**: Admin Features
- Complete user management
- Analytics & reports
- Dispute resolution

**Phase 8**: Testing & Deployment
- Unit tests
- Integration tests
- Production deployment

---

## 8. Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_jwt_secret_key
```

### Frontend (.env.local)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

### Admin-app (.env.local)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 9. API Communication

### Frontend (User App)
- Uses axios with `authToken` in Authorization header
- All requests intercepted to inject token
- Token stored in `localStorage` under key `authToken`

### Admin-app
- Uses axios with `adminToken` in Authorization header
- All requests intercepted to inject token
- Token stored in `localStorage` under key `adminToken`

### Backend
- Validates Bearer token in Authorization header
- Returns 401 if token invalid/expired
- Checks user role/type for authorization

---

## 10. Database Models Used

**User Types in MongoDB**:
- `User` (base) → `userType: "customer"` → `Customer`
- `User` (base) → `userType: "worker"` → `Worker`
- Admin not in User collection (separate admin table or field)

**Collections**:
1. users (customers & workers)
2. workers (extended worker profile)
3. jobs
4. jobApplications
5. hires (contracts)
6. messages & conversations
7. reviews
8. documentVerifications
9. transactions
10. notifications
11. skills

---

## 11. Quick Reference

### User App
- **Runs on**: http://localhost:5173
- **Token Key**: `authToken`
- **Public Routes**: `/`, `/customer/login`, `/customer/register`, `/worker/login`, `/worker/register`
- **Protected Routes**: `/customer/dashboard`, `/worker/dashboard`

### Admin App
- **Runs on**: http://localhost:5174
- **Token Key**: `adminToken`
- **Public Routes**: `/login`
- **Protected Routes**: `/dashboard` and all other admin routes

### Backend
- **Runs on**: http://localhost:5000
- **API Base**: http://localhost:5000/api
- **Auth Header**: `Authorization: Bearer {token}`


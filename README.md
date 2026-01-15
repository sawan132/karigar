# Karigar - Construction Worker Marketplace Platform

A comprehensive MERN stack marketplace application that connects construction workers with job posters, enabling seamless hiring, job posting, and worker verification.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Models](#database-models)
- [Features in Development](#features-in-development)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Current Features
- **User Authentication**
  - Registration for Workers and Job Posters
  - JWT-based login/logout
  - Secure password hashing with bcryptjs
  - Profile management and updates
  - Password change functionality

- **Worker Verification System**
  - Document upload (Aadhaar, Voter Card, Driving License)
  - OCR-based information extraction using Tesseract.js
  - Admin approval/rejection workflow
  - Automatic worker profile creation on verification

- **Secure Communication**
  - Bearer token authentication
  - Role-based access control
  - Protected routes for workers and job posters

### Upcoming Features
- Job Posting & Search
- Job Applications
- Worker Profile & Ratings
- Messaging System
- Payment Integration
- Geolocation-based Search
- Review & Rating System
- Contract Management

## 🛠️ Tech Stack

### Backend
- **Framework:** Node.js + Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **OCR:** Tesseract.js
- **File Upload:** Multer

### Frontend (Coming Soon)
- React.js
- Redux for state management
- Tailwind CSS

### Tools & Services
- Nodemon (development)
- Dotenv (environment management)
- CORS support
- MongoDB Compass (database management)

## 📁 Project Structure

```
Karigar/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   └── documentVerificationController.js
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT verification
│   │   └── uploadMiddleware.js  # File upload config
│   ├── models/
│   │   ├── User.js
│   │   ├── Worker.js
│   │   ├── Job.js
│   │   ├── JobApplication.js
│   │   ├── Hire.js
│   │   ├── Review.js
│   │   ├── Message.js
│   │   ├── Conversation.js
│   │   ├── Transaction.js
│   │   ├── Notification.js
│   │   ├── DocumentVerification.js
│   │   └── Skill.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── documentVerificationRoutes.js
│   ├── .env                     # Environment variables
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js                # Entry point
├── frontend/                    # Coming soon
├── .gitignore
└── README.md
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account
- Git

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/karigar.git
cd karigar
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies (When Available)
```bash
cd frontend
npm install
```

## ⚙️ Configuration

### Backend Setup

1. Create a `.env` file in the `backend` directory:
```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://admin:password@cluster.mongodb.net/?appName=karigar
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

2. Update the values:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Create a strong random secret key

## 🎯 Running the Application

### Development Mode

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

### Production Mode

```bash
cd backend
npm start
```

## 📡 API Documentation

### Authentication Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user (worker/jobPoster) |
| POST | `/api/auth/login` | ❌ | User login with email/password |
| GET | `/api/auth/me` | ✅ | Get current user profile |
| PUT | `/api/auth/update-profile` | ✅ | Update user profile |
| POST | `/api/auth/change-password` | ✅ | Change user password |
| POST | `/api/auth/logout` | ✅ | Logout (token deletion) |

### Document Verification Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/documents/upload/:userId` | ❌ | Upload document with OCR |
| GET | `/api/documents/:userId/status` | ❌ | Check verification status |
| GET | `/api/documents/admin/pending` | ✅ | Get pending documents (admin) |
| POST | `/api/documents/admin/approve/:verificationId/:documentType` | ✅ | Approve document |
| POST | `/api/documents/admin/reject/:verificationId/:documentType` | ✅ | Reject document |

### Request/Response Examples

**Register Worker:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "Sawan Kumar",
  "email": "sawan@example.com",
  "password": "password123",
  "phone": "9876543210",
  "userType": "worker"
}
```

**Login:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "sawan@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "name": "Sawan Kumar",
    "email": "sawan@example.com",
    "userType": "worker",
    "isVerified": false
  }
}
```

## 🗄️ Database Models

### User
- name, email, password, phone
- address, profilePicture, bio
- userType (worker/jobPoster/both)
- isVerified, timestamps

### Worker
- userId (reference)
- skills[], hourlyRate, dayRate, experience
- certifications[], portfolio[]
- availability, serviceRadius
- location (geospatial), rating
- isVerified status

### Job
- posterId, title, description
- category, location
- budget (min/max), timeline
- status, images
- applications[], reviews[]

### DocumentVerification
- userId, documents[]
- documentType (aadhaar/voterCard/drivingLicense)
- extractedData (OCR results)
- verificationStatus, rejectionReason
- approvalWorkflow

### Additional Models
- JobApplication, Hire, Review, Message, Conversation
- Transaction, Notification, Skill

## 🔄 Features in Development

- [ ] Worker Profile & Search
- [ ] Job Posting System
- [ ] Job Applications
- [ ] Messaging System
- [ ] Payment Integration
- [ ] Rating & Review System
- [ ] Contract Management
- [ ] Admin Dashboard
- [ ] Frontend UI (React)
- [ ] Mobile App (React Native)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Use consistent naming conventions
- Add comments for complex logic
- Follow the existing code structure
- Test your changes before submitting PR

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team

**Lead Developer:** Sawan Kumar  
**Project Manager:** [Your Name]

## 📞 Contact & Support

For questions, feedback, or support:
- Email: support@karigar.app
- GitHub Issues: [Report a bug](https://github.com/yourusername/karigar/issues)
- Discussions: [Ask a question](https://github.com/yourusername/karigar/discussions)

---

**Last Updated:** January 15, 2026  
**Version:** 1.0.0 (Backend - In Development)

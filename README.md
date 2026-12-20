

# InsightAI – AI-Powered Analytics Dashboard

## 1. Project Overview

InsightAI is a full-stack AI-powered analytics dashboard designed to provide users with an interactive platform for monitoring business metrics, managing users, exploring reports, and receiving AI-assisted insights.

The application combines modern frontend technologies with secure backend APIs, database integration, and Generative AI to demonstrate a scalable SaaS dashboard architecture.

## 2. Key Features

- Interactive dashboard with KPI cards and revenue charts
- AI-powered assistant using Google Gemini
- User registration and login
- JWT-based authentication and protected APIs
- MongoDB database integration
- User management with search, filtering, sorting, and pagination
- Analytics and reports page
- Recent activity dashboard section
- Responsive layout and reusable UI components
- REST API integration between frontend and backend

## 3. Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose

### Authentication and AI
- JSON Web Tokens (JWT)
- bcryptjs
- Google Gemini API

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub

## 4. Project Architecture

InsightAI follows a client-server architecture.

- Frontend: Provides the dashboard interface, navigation, forms, charts, and AI chat experience.
- Backend: Handles authentication, business APIs, authorization, and AI requests.
- Database: MongoDB stores application user information.
- AI Service: Google Gemini processes AI assistant requests through the backend.

## 5. Project Structure

```text
insight-ai/
├── frontend/
│   ├── app/
│   │   ├── ai-assistant/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── reports/
│   │   ├── users/
│   │   └── ...
│   ├── components/
│   │   └── dashboard.tsx
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.ts
│   ├── .env
│   └── package.json
├── .gitignore
└── README.md
```

## 6. Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Google Gemini API key

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

http://localhost:3000

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | API health check |
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/auth/profile` | Get authenticated user profile |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |
| GET | `/api/users` | Retrieve users with search and pagination |
| POST | `/api/ai/chat` | Send a message to the AI assistant |

Protected endpoints require valid authentication.

## 8. AI Integration

InsightAI integrates Google Gemini to provide an AI-powered chat assistant.

The assistant can respond to user questions and provide dashboard-related insights using relevant application context.

AI requests are handled by the backend to keep API credentials secure and separate from frontend code.

## 9. Security

- JWT-based authentication
- Password hashing using bcryptjs
- Protected backend routes
- Environment variables for sensitive credentials
- Backend authorization for protected resources

## 10. Testing and Quality Assurance

API endpoints are tested using Postman.

Frontend functionality is manually verified during development.

Automated unit, component, and end-to-end testing with Vitest, React Testing Library, and Playwright is planned as part of the final project quality assurance process.

## 11. Deployment

The planned deployment architecture is:

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

Production environment variables will be configured securely through the hosting platforms.

Live deployment links will be added after deployment and verification.

## 12. Future Improvements

- Automated unit and end-to-end testing
- Exportable analytics reports
- Live business analytics data
- Additional AI-powered insights
- Production deployment and CI/CD automation
- Expanded accessibility and performance testing

## 13. Project Goal

The goal of InsightAI is to demonstrate modern full-stack development practices, responsive dashboard design, secure API integration, AI-assisted functionality, maintainable architecture, and production deployment readiness.


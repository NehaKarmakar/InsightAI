# InsightAI – AI-Powered Analytics Dashboard

A modern, responsive SaaS analytics dashboard that combines business analytics, interactive data visualization, user management, and AI-powered insights in one application.

InsightAI is designed to demonstrate modern frontend engineering practices using Next.js, React, TypeScript, Tailwind CSS, REST API integration, AI-assisted development, automated testing, and cloud deployment.

## Live Demo

**Live Application:** https://insightai-frontend-5s2o8dkfw-neha-9b0a.vercel.app/

**GitHub Repository:** https://github.com/NehaKarmakar/InsightAI

## Project Overview

InsightAI provides a centralized dashboard for exploring business metrics, monitoring revenue trends, managing users, reviewing reports, and interacting with an AI assistant for business insights.

The project focuses on building a professional SaaS experience with responsive UI, reusable components, secure authentication, API integration, maintainable architecture, and production deployment.

## Key Features

### Analytics Dashboard
- KPI cards for business metrics
- Revenue visualization using interactive charts
- Recent activity overview
- Responsive analytics interface

### AI-Powered Assistant
- AI chat interface powered by Google Gemini
- AI-generated business insights
- Dashboard-related analytical questions
- Backend API integration for AI responses
- Error handling for AI requests

### Authentication and User Management
- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Protected backend API endpoints
- MongoDB user data storage

### User Management
- User listing
- Search by name and email
- Date filtering
- Sorting
- Pagination

### Reports
- Analytics reports interface
- Business metrics presentation
- Interactive dashboard-oriented reporting

### Responsive Design
- Desktop, tablet, and mobile layouts
- Mobile navigation with hamburger menu
- Consistent dashboard styling
- Responsive UI components

## Technology Stack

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
- REST API architecture

### Database
- MongoDB Atlas
- Mongoose

### AI Integration
- Google Gemini API

### Authentication and Security
- JSON Web Tokens (JWT)
- bcryptjs
- Protected API routes
- Environment-based configuration

### Testing and Quality Assurance
- Vitest
- React Testing Library
- Playwright
- TypeScript checks
- Production build validation

### Deployment and CI/CD
- Vercel for frontend deployment
- Render for backend deployment
- MongoDB Atlas for database hosting
- GitHub Actions for CI/CD

## Application Architecture

InsightAI follows a frontend-backend architecture.

```mermaid
flowchart TD
    U[User] --> F[Next.js Frontend]
    F --> A[Express REST API]
    A --> M[Authentication Middleware]
    M --> D[MongoDB Atlas]
    A --> G[Google Gemini API]
    A --> R[Dashboard and User Data]
    R --> F
    G --> F
```

### Frontend Structure

```text
frontend/
├── app/
│   ├── ai-assistant/
│   ├── login/
│   ├── reports/
│   ├── signup/
│   ├── users/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── dashboard.tsx
├── public/
├── tests/
├── package.json
├── next.config.ts
├── playwright.config.ts
├── vitest.config.ts
├── vitest.setup.ts
└── tsconfig.json
```

### Backend Structure

```text
backend/
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── controllers/
│   │   └── aiController.ts
│   ├── middleware/
│   │   └── auth.ts
│   ├── models/
│   │   └── User.ts
│   ├── routes/
│   │   ├── ai.ts
│   │   └── auth.ts
│   └── server.ts
├── package.json
└── tsconfig.json
```

## API Overview

The backend exposes REST API endpoints for authentication, dashboard data, user management, and AI interaction.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend root endpoint |
| GET | `/api/health` | Health check |
| POST | `/api/auth/signup` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/profile` | Authenticated user profile |
| GET | `/api/dashboard/stats` | Dashboard analytics |
| GET | `/api/users` | User listing and management |
| POST | `/api/ai/chat` | AI assistant interaction |

Protected endpoints use authentication middleware to verify access.

## AI Integration

InsightAI integrates Google Gemini through the backend.

The AI assistant allows users to interact with business analytics using natural language.

The implementation includes:
- Backend AI API integration
- Prompt-based AI interaction
- Dynamic AI-generated responses
- Request error handling
- Environment-based API key configuration

AI-generated code and implementation decisions were reviewed and refined during development.

## Environment Configuration

Environment variables are used to configure the application without exposing sensitive credentials in source code.

### Backend

Create a `.env` file inside the `backend/` directory.

Example configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

### Frontend

Create a `.env.local` file inside the `frontend/` directory.

```env
NEXT_PUBLIC_API_URL=your_backend_api_url
```

Replace the placeholder values with your actual environment configuration.



## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/NehaKarmakar/InsightAI.git
cd InsightAI
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create the backend `.env` file and configure the required environment variables.

Run the backend using the available development script:

```bash
npm run dev
```

### 3. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create the frontend `.env.local` file and configure the backend API URL.

Start the frontend development server:

```bash
npm run dev
```

### 4. Open the Application

Visit:

```text
http://localhost:3000
```

Ensure the backend is running and the required database and AI environment variables are configured.

## Testing

InsightAI includes automated testing and build validation.

### Unit and Component Testing

Vitest and React Testing Library are configured for frontend testing.

Reported test result:

- 6 Vitest tests passed

### End-to-End Testing

Playwright is configured for browser-based testing.

Reported test result:

- 8 Playwright smoke tests passed

### Build and TypeScript Validation

The project was verified with:

- Successful production build
- Successful TypeScript checks
- Static page generation
- GitHub Actions CI workflow

The current automated tests primarily cover smoke and page-rendering scenarios. Comprehensive interactive workflow and accessibility coverage can be expanded further.

Refer to `TESTING_REPORT.md` for testing details.

## Performance, Security, and Accessibility

The project incorporates several production-oriented practices:

- Responsive layouts
- Next.js production build optimization
- Environment-based configuration
- Password hashing
- JWT authentication
- Protected API endpoints
- API error handling
- SEO metadata configuration
- Accessibility and usability review documentation

Refer to `ACCESSIBILITY_AUDIT.md` for accessibility review notes.

## Project Documentation

Additional project documentation is available in the repository:

| File | Description |
|---|---|
| `PROJECT_DESIGN.md` | Project architecture, UI/UX, and design documentation |
| `AI_DEVELOPMENT.md` | AI-assisted development workflow and implementation notes |
| `TESTING_REPORT.md` | Testing setup, results, and quality assurance notes |
| `ACCESSIBILITY_AUDIT.md` | Accessibility and usability review |

## Deployment

The application is deployed using cloud hosting services.

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **CI/CD:** GitHub Actions

The live frontend is available at:

https://insightai-frontend-5s2o8dkfw-neha-9b0a.vercel.app/

## Future Improvements

Potential future enhancements include:

- Expanded unit and component test coverage
- More comprehensive end-to-end workflow testing
- Advanced analytics and customizable reports
- Additional dashboard visualizations
- Improved AI insight generation
- Expanded accessibility testing
- More detailed analytics and data export functionality

## Author

**InsightAI Development Project**

GitHub: https://github.com/NehaKarmakar/InsightAI

## License

This project was developed as a frontend engineering and AI-powered SaaS dashboard assignment.

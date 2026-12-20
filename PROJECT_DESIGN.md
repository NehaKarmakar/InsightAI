

# InsightAI – Project Architecture & UI/UX Design Documentation

## 1. Project Overview

**Project Name:** InsightAI – AI-Powered Analytics Dashboard

**Project Type:** Full-Stack AI-Powered SaaS Web Application

**Objective:**

InsightAI is a professional, responsive analytics dashboard designed to demonstrate modern frontend engineering, application architecture, API integration, authentication, AI-powered functionality, testing, and production deployment.

The application provides analytics visualization, user management, reports, and an AI assistant through a centralized dashboard interface.

## 2. Target Users

InsightAI is designed for:

- Business owners who need an overview of business performance.
- Analytics users who want to explore dashboard metrics and reports.
- Administrators who need user management functionality.
- SaaS users who want AI-assisted insights through a conversational interface.

## 3. Core Features

### Dashboard and Analytics
- Interactive analytics dashboard.
- KPI cards displaying key metrics.
- Revenue visualization using charts.
- Recent activity overview.
- Responsive dashboard layout.

### AI Assistant
- AI-powered chat interface using Google's Gemini API.
- Dashboard-context-aware AI responses.
- Backend integration for AI requests.
- Prompt engineering and error handling.

### Authentication and Security
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected backend API routes.
- Authenticated user profile functionality.
- Environment-based configuration for sensitive credentials.

### User Management
- User listing and management interface.
- Search users by name or email.
- Date-based filtering.
- Sorting by name and registration order.
- Pagination for user records.

### Reports
- Analytics reports dashboard.
- Data visualization and reporting interface.
- Demo report data for project presentation.

### User Interface
- Responsive design for desktop, tablet, and mobile.
- Sidebar navigation.
- Mobile hamburger navigation.
- Interactive dashboard search.
- Reusable React components.
- Tailwind CSS styling.
- Lucide React icons.
- Consistent application branding.

### Additional Features
- SEO-friendly metadata.
- API integration with backend services.
- Automated testing.
- CI/CD using GitHub Actions.
- Production deployment.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework and application routing |
| React | Component-based UI development |
| TypeScript | Type safety and maintainable code |
| Tailwind CSS | Responsive styling and UI design |
| Recharts | Analytics charts and visualization |
| Lucide React | Icons and interface elements |
| Node.js | Backend runtime |
| Express.js | REST API development |
| TypeScript | Backend type safety |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB data modeling |
| bcryptjs | Password hashing |
| JWT | Authentication |
| Google Gemini API | AI-powered assistant |
| Vitest | Unit and component testing |
| React Testing Library | UI component testing |
| Playwright | Browser-based end-to-end testing |
| GitHub Actions | Continuous integration |
| Vercel | Frontend hosting |
| Render | Backend hosting |

## 5. Application Architecture

InsightAI follows a full-stack architecture with separate frontend and backend applications.

The frontend communicates with the backend through REST API requests. The backend handles authentication, database operations, protected resources, and AI API integration.

MongoDB Atlas stores application data, while the Gemini API provides AI-generated responses.

### Architecture Diagram

```mermaid
flowchart TD
    U[User / Browser]

    subgraph Frontend
        N[Next.js Application]
        R[React Components]
        D[Dashboard and Analytics]
        A[AI Assistant Interface]
        P[Application Pages]
    end

    subgraph Backend
        E[Node.js and Express API]
        AU[Authentication and JWT]
        US[User Management APIs]
        DS[Dashboard Statistics API]
        AI[AI Chat API]
    end

    DB[(MongoDB Atlas)]
    GM[Google Gemini API]

    U --> N
    N --> R
    R --> D
    R --> A
    R --> P

    N --> E
    E --> AU
    E --> US
    E --> DS
    E --> AI

    AU --> DB
    US --> DB
    DS --> DB
    AI --> GM
```

### Architecture Responsibilities

**Frontend**
- Displays dashboard pages and analytics.
- Manages navigation and user interactions.
- Provides login and signup interfaces.
- Displays user records and reports.
- Provides the AI assistant chat interface.
- Communicates with backend REST APIs.

**Backend**
- Processes API requests.
- Handles user registration and login.
- Verifies authentication tokens.
- Protects authenticated resources.
- Retrieves application data from MongoDB.
- Integrates the Gemini API for AI responses.

**Database**
- Stores application user information.
- Provides persistent data storage through MongoDB Atlas.

**AI Service**
- Receives AI requests through the backend.
- Uses the Gemini API to generate responses.
- Returns AI-generated content to the frontend.

## 6. Frontend Folder Structure

The frontend uses Next.js App Router and reusable React components.

```text
frontend/
├── app/
│   ├── ai-assistant/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── reports/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   ├── users/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── dashboard.tsx
│
├── public/
├── tests/
├── test-results/
├── package.json
├── playwright.config.ts
├── vitest.config.ts
└── ...
```

### Frontend Responsibilities

| Directory / File | Responsibility |
|---|---|
| `app/` | Application routes and page structure |
| `app/page.tsx` | Main dashboard entry page |
| `app/login/` | User login page |
| `app/signup/` | User registration page |
| `app/users/` | User management page |
| `app/reports/` | Reports interface |
| `app/ai-assistant/` | AI assistant page |
| `app/layout.tsx` | Root layout and metadata |
| `app/globals.css` | Global styles |
| `components/` | Reusable UI and dashboard components |
| `public/` | Static assets |
| `tests/` | Automated test files |
| `test-results/` | Test output and generated reports |

## 7. Backend Architecture

The backend is implemented using Node.js, Express, TypeScript, and MongoDB.

```text
backend/
├── src/
├── package.json
├── package-lock.json
├── tsconfig.json
└── ...
```

The backend source code is organized to handle API routing, application logic, authentication, database operations, and AI integration.

### Backend Responsibilities

- User registration and authentication.
- Password hashing and verification.
- JWT generation and verification.
- Protected API authorization.
- Dashboard statistics retrieval.
- User management and data filtering.
- Database communication through Mongoose.
- Gemini API integration.
- API error handling.

## 8. UI/UX Design Principles

InsightAI follows a modern SaaS dashboard design approach.

### Visual Identity
- Professional analytics dashboard appearance.
- Consistent visual styling across pages.
- Clear information hierarchy.
- Organized dashboard sections.
- Reusable interface components.
- Consistent navigation patterns.
- Readable typography and structured spacing.

### Dashboard Design

The main dashboard includes:
- KPI summary cards.
- Analytics charts.
- Recent activity information.
- Sidebar navigation.
- Search functionality.
- Responsive content layout.

The interface is designed to make important metrics easy to identify and dashboard features easy to navigate.

### Component Reusability

Reusable components help maintain consistency across the application.

The dashboard component provides a shared interface structure, while individual pages represent application features such as users, reports, authentication, and AI assistant functionality.

## 9. Design System

InsightAI uses Tailwind CSS and shared styling to maintain consistent UI presentation.

### Design System Elements

| Element | Design Approach |
|---|---|
| Colors | Consistent dashboard color palette |
| Typography | Clear hierarchy for titles, headings, and body text |
| Spacing | Structured spacing between interface sections |
| Cards | Reusable dashboard and analytics card styling |
| Buttons | Consistent interactive controls |
| Forms | Structured authentication and user input interfaces |
| Navigation | Shared sidebar and responsive mobile navigation |
| Icons | Lucide React icon system |
| Charts | Recharts visualization components |

The exact color values, typography, and component styles are maintained in the frontend styling files.

## 10. Responsive Design

InsightAI supports desktop, tablet, and mobile screen sizes.

### Desktop
- Persistent sidebar navigation.
- Dashboard cards and charts arranged in a structured layout.
- Expanded analytics and user management views.

### Tablet
- Adaptive dashboard layout.
- Flexible card and chart sizing.
- Navigation adjusted for smaller screen dimensions.

### Mobile
- Hamburger menu for navigation.
- Responsive dashboard content.
- Adapted card and chart layouts.
- Mobile-friendly page navigation.
- Search and user interface controls designed for smaller screens.

Responsive behavior is implemented using Tailwind CSS and application layout styling.

## 11. Authentication and Security Architecture

The application uses backend authentication and protected API routes.

### Authentication Flow

1. User submits registration or login details.
2. Frontend sends the request to the backend.
3. Backend validates user information.
4. Passwords are hashed and verified using bcryptjs.
5. JWT authentication is used to identify authenticated users.
6. Protected API endpoints verify authentication before returning restricted data.

### Security Practices
- Password hashing.
- JWT-based authentication.
- Protected backend resources.
- Environment variables for sensitive configuration.
- Backend-controlled AI API integration.
- Exclusion of secret environment files from Git.

## 12. AI Integration Architecture

InsightAI integrates Google's Gemini API through the backend.

### AI Request Flow

1. User enters a message in the AI assistant interface.
2. Frontend sends the request to the backend AI endpoint.
3. Backend prepares the AI request and relevant dashboard context.
4. Backend communicates with the Gemini API.
5. Gemini generates a response.
6. Backend returns the response to the frontend.
7. The AI assistant displays the generated content.

The integration demonstrates Generative AI usage, prompt engineering, backend API communication, and error handling.

## 13. API Integration

The frontend communicates with backend REST APIs.

| Endpoint | Function |
|---|---|
| `GET /` | Backend root endpoint |
| `GET /api/health` | API health check |
| `POST /api/auth/signup` | User registration |
| `POST /api/auth/login` | User authentication |
| `GET /api/auth/profile` | Authenticated user profile |
| `GET /api/dashboard/stats` | Dashboard statistics |
| `GET /api/users` | User management data |
| `POST /api/ai/chat` | AI assistant requests |

The API layer supports authentication, dashboard data retrieval, user management, and AI-powered functionality.

## 14. Testing and Quality Assurance

The application uses multiple testing tools.

- Vitest for unit and component smoke tests.
- React Testing Library for UI component testing.
- Playwright for browser-based end-to-end smoke testing.
- Production build validation.
- TypeScript verification.
- Manual verification of deployed application functionality.

Previously reported results include:
- 6 Vitest tests passed.
- 8 Playwright smoke tests passed.
- Successful production build.

The existing testing report describes testing coverage and results.

## 15. Deployment Architecture

InsightAI is deployed using separate frontend and backend hosting platforms.

| Component | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |
| CI/CD | GitHub Actions |

### Deployment Flow

1. Source code is maintained in GitHub.
2. GitHub Actions runs configured checks.
3. Frontend is deployed to Vercel.
4. Backend is deployed to Render.
5. Backend connects to MongoDB Atlas.
6. Frontend communicates with the deployed backend.
7. The deployed application is verified through browser testing.

## 16. Project Links

**GitHub Repository**

https://github.com/NehaKarmakar/InsightAI

**Live Frontend**

https://insightai-frontend-5s2o8dkfw-neha-9b0a.vercel.app/

## 17. Conclusion

InsightAI demonstrates the development of a modern AI-powered SaaS dashboard using industry-relevant frontend and backend technologies.

The project combines responsive UI/UX, reusable components, authentication, REST API integration, database connectivity, AI-powered functionality, automated testing, CI/CD, and production deployment.

It provides a practical demonstration of full-stack application development and AI-assisted engineering workflows.


# CaterPro – Online Catering Service Platform

CaterPro is a full-stack online catering service platform that connects customers with catering managers. Customers can explore catering packages, book catering services, track event progress, and make payments. Managers can manage packages and bookings, while administrators manage the platform.

## Live Links

- **Frontend:** https://b-14-assignment-10-client-side.vercel.app/
- **Backend API:** https://b-14-assignment-10-server-side-4a37.vercel.app/

## Features

### Customer
- User registration and login.
- Browse catering categories and packages.
- Search, filter, and sort packages.
- Book catering services.
- View booking history and booking status.
- Track event progress.
- Pay after service completion.
- View payment history.
- Submit reviews and ratings.

### Catering Manager
- Apply for a manager account.
- Create, update, and manage catering packages.
- View customer bookings.
- Update event progress.
- View payment records and revenue information.

### Admin
- Manage customers and catering managers.
- Approve or reject manager applications.
- Manage platform packages.
- View platform statistics and analytics.
- Monitor booking trends and revenue.

### Additional Features
- Role-based dashboards.
- Protected routes.
- Google authentication.
- Image upload.
- SSLCommerz payment integration.
- AI-powered catering assistant.
- Responsive user interface.

## Technologies Used

- Next.js 16.5.2
- React 19.3.1
- TypeScript
- Tailwind CSS 4
- Better Auth
- Base UI
- Shadcn UI
- Lucide React

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_CLIENT_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd catering-client-side
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
```

For production, configure the appropriate backend URL in your deployment environment.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 6. Build the project

```bash
npm run build
```

## Backend

The backend is maintained in a separate repository and provides the API, authentication, database, booking, and payment functionality.

**Backend API:** https://b-14-assignment-10-server-side-4a37.vercel.app/

## Project Purpose

CaterPro provides a centralized platform to simplify catering service discovery, booking, event management, and payment processing.
# Authentication Project

Full-stack MERN authentication app with email-based OTP verification and password reset.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Auth: JWT + HTTP-only cookies
- Email: Nodemailer (Brevo SMTP)

## Project Structure

```text
Authentication/
  cleint/
    client/      # Frontend (Vite + React)
  server/        # Backend (Express + MongoDB)
```

## Detailed Files and Folders

```text
cleint/client/
  public/                    # Static public assets
  src/
    assets/
      assets.js              # Image/asset exports used in UI
      emailTemplates.js      # Frontend email-related template data
    Components/
      Header.jsx             # Header UI component
      Navbar.jsx             # Navigation UI component
    Context/
      AppContext.jsx         # Global app state (auth status, user, backend URL)
    Pages/
      Home.jsx               # Main landing/dashboard page
      Login.jsx              # User login page
      Emailverify.jsx        # Account email OTP verification page
      Resetpassword.jsx      # Password reset flow page
    App.jsx                  # Main route/layout composition
    main.jsx                 # React entry point
    index.css                # Global styles
  index.html                 # Vite HTML template
  package.json               # Frontend scripts and dependencies

server/
  config/
    mongondb.js              # MongoDB connection setup
    nodemailer.js            # SMTP transporter setup
  controllers/
    authcontroller.js        # Register/login/logout/OTP/reset handlers
    usercontroller.js        # User-related handlers
  middlewire/
    userauth.js              # Auth middleware (token/user validation)
  models/
    userModels.js            # Mongoose user schema/model
  routes/
    authroutes.js            # Auth API route mapping
    userRoutes.js            # User API route mapping
  utils/
    emailService.js          # Reusable email sending helper
  server.js                  # Express app bootstrap and middleware setup
  test-email.js              # Local email test script
  package.json               # Backend scripts and dependencies
```

## Frontend Layer Summary

- Components: Reusable UI blocks in src/Components.
- Pages: Route-level screens in src/Pages.
- Context: Shared app state and auth logic in src/Context/AppContext.jsx.
- Assets: Shared static references in src/assets.

## Backend Layer Summary

- Routes: Define API endpoints and map to controllers.
- Controllers: Implement request/response business logic.
- Models: Define MongoDB schemas.
- Middleware: Handle request guards/auth checks.
- Config: Centralize MongoDB and email transporter setup.
- Utils: Shared helper functions (for example, unified email sending).

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB connection string
- Brevo SMTP credentials (or compatible SMTP provider)

## Environment Variables

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGODB_URL=mongodb://127.0.0.1:27017
JWT_SECRET=your_jwt_secret

SMTP_USER=your_brevo_smtp_user
SMTP_PASS=your_brevo_smtp_password
SENDER_EMAIL=your_verified_sender@example.com

NODE_ENV=development
```

Create a `.env` file inside `cleint/client/`:

```env
VITE_BACKEND_URL=http://localhost:5000
```

## Install Dependencies

Run from the workspace root:

```bash
cd server
npm install

cd ../cleint/client
npm install
```

## Run the App

Start backend:

```bash
cd server
npm start
```

Start frontend (new terminal):

```bash
cd cleint/client
npm run dev
```

Frontend default URL: `http://localhost:5173`

## Available Scripts

### Server (`server/package.json`)

- `npm start` - Run backend server

### Client (`cleint/client/package.json`)

- `npm run dev` - Start Vite dev server
- `npm run build` - Build production assets
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Base Routes

- Auth routes: `/api/auth`
- User routes: `/api/user`

## Notes

- CORS currently allows: `http://localhost:5173` and `http://localhost:5174`.
- MongoDB connects to `${MONGODB_URL}/mern-auth`.
- Authentication token is stored in an HTTP-only cookie.

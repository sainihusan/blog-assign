# Mini Blog & Notes Manager

A beginner-friendly full-stack project that teaches how a Next.js frontend talks to a Node.js and Express backend. The app supports authentication, profile pictures, protected routes, role checks, CRUD posts, search, filters, pagination, and JSON-file storage with the Node `fs` module.

## Tech Stack

Frontend:

- Next.js App Router
- React with JavaScript
- Tailwind CSS
- Axios
- Context API
- Next.js middleware for route protection
- Next Image for remote images and uploaded avatars

Backend:

- Node.js
- Express.js
- JWT authentication
- bcryptjs password hashing
- Multer uploads
- CORS
- Helmet
- Express Rate Limit
- JSON files with `fs`

## Folder Structure

```text
.
|-- backend
|   |-- app.js
|   |-- config
|   |-- controllers
|   |-- data
|   |-- examples
|   |-- middleware
|   |-- routes
|   |-- services
|   |-- uploads
|   `-- utils
|-- frontend
|   |-- app
|   |-- components
|   |-- context
|   |-- hooks
|   |-- public
|   |-- services
|   |-- styles
|   `-- utils
`-- docs
```

## Installation

Run these commands from the project root.

```powershell
npm run install:all
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env.local
```

Then edit `backend\.env` and replace `JWT_SECRET` with a long random value.

## Run Commands

Backend:

```powershell
npm run dev:backend
```

Frontend in another terminal:

```powershell
npm run dev:frontend
```

Open `http://localhost:3000`.

Build the frontend:

```powershell
npm run build:frontend
```

Run learning examples:

```powershell
npm run example:event-loop
npm run example:stream
npm run example:cluster
```

## Environment Variables

Backend `.env`:

```text
PORT=5000
CLIENT_URL=http://localhost:3000
JWT_SECRET=replace-this-with-a-long-random-secret
JWT_EXPIRES_IN=7d
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=120
```

Frontend `.env.local`:

```text
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Request Flow

```text
Next.js page
-> frontend service module
-> Axios request
-> Express route
-> controller
-> service
-> JSON data helper
-> JSON file
-> response
-> React state update
```

Example:

1. `frontend/app/create-post/page.jsx` collects form data.
2. `frontend/services/postService.js` sends an Axios `POST /posts`.
3. `backend/routes/postRoutes.js` matches the route and runs auth middleware.
4. `backend/controllers/postController.js` turns the request into a service call.
5. `backend/services/postService.js` validates ownership and business rules.
6. `backend/utils/fileStore.js` reads and writes `backend/data/posts.json`.
7. The API sends a JSON response and the page redirects to the post detail view.

## Authentication Flow

1. Register or login sends email and password to `/api/auth/register` or `/api/auth/login`.
2. The backend validates input.
3. Passwords are hashed with bcrypt before saving.
4. Login compares the submitted password against the stored hash.
5. A signed JWT is returned with the public user profile.
6. The frontend stores the token in local storage and a simple cookie.
7. Axios attaches the token as `Authorization: Bearer <token>`.
8. Express auth middleware verifies the token and sets `req.user`.
9. Protected controllers use `req.user` for ownership and role checks.

## Middleware Flow

Backend middleware order in `backend/app.js`:

1. Helmet security headers.
2. CORS for the frontend origin.
3. Rate limiting.
4. JSON and form parsers.
5. Request logger.
6. Static `/uploads` serving.
7. API routes.
8. 404 handler.
9. Global error handler.

Frontend route protection:

- `frontend/middleware.js` checks for the `blog_token` cookie on protected paths.
- `frontend/components/ProtectedRoute.jsx` also checks Context API auth state in the browser.

## Major Files

Backend:

- `backend/app.js`: creates the Express app, registers global middleware, serves uploads, and mounts API routers.
- `backend/routes/*.js`: defines endpoint URLs and route-specific middleware.
- `backend/controllers/*.js`: handles HTTP request and response shape.
- `backend/services/*.js`: contains business logic such as registering users, filtering posts, and updating profiles.
- `backend/middleware/authMiddleware.js`: verifies JWTs and checks roles.
- `backend/middleware/uploadMiddleware.js`: configures Multer for profile image uploads.
- `backend/utils/fileStore.js`: reads and writes JSON files with `fs/promises`.
- `backend/examples/*.js`: standalone Node.js concept demos.

Frontend:

- `frontend/app/layout.jsx`: wraps every page with shared layout and auth provider.
- `frontend/app/*/page.jsx`: App Router pages for public and protected workflows.
- `frontend/context/AuthContext.jsx`: owns login state, token storage, logout, and user updates.
- `frontend/services/*.js`: keeps API calls separate from page components.
- `frontend/services/api.js`: configures Axios base URL, token headers, and API error handling.
- `frontend/components/*.jsx`: reusable UI for navigation, forms, loaders, post cards, and protected routes.
- `frontend/middleware.js`: redirects unauthenticated users before protected pages render.

## API Documentation

See `docs/API.md`.

## Postman Collection

Import `docs/postman_collection.json`. The collection stores `token` and `postId` variables automatically after successful auth and create-post requests.

## Learning Notes

See `docs/LEARNING_NOTES.md` for Node.js, Express.js, and Next.js concept explanations.

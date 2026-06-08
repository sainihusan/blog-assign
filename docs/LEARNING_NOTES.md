# Learning Notes

## Node.js Concepts

### Event Loop

Node.js runs synchronous code first, then handles queued asynchronous callbacks. Promise callbacks use the microtask queue, while timers and I/O callbacks run in later event loop phases.

Run:

```powershell
npm run example:event-loop
```

File:

```text
backend/examples/eventLoopExample.js
```

### Async/Await and Promises

The backend services use `async` functions because JSON file reads and writes are asynchronous. `await readJson("posts.json")` pauses that service function until the promise resolves, without blocking the whole Node.js process.

### Callbacks

Multer and stream events use callbacks and event listeners. Callback style is common in older Node APIs and still appears in middleware libraries.

### CommonJS vs ES Modules

The backend uses CommonJS:

```js
const express = require("express");
module.exports = app;
```

The frontend uses ES modules:

```js
import Link from "next/link";
export default function Page() {}
```

CommonJS is often used in classic Node.js Express apps. ES modules are standard in modern frontend tooling and supported in Node when configured.

### Modules

Each major concern is split into a module:

- Routes define URLs.
- Controllers handle request and response shape.
- Services hold business logic.
- Middleware handles cross-cutting behavior.
- Utils provide shared helpers.

### File System

`backend/utils/fileStore.js` uses `fs/promises` to read and write JSON files. It writes to a temporary file first, then renames it, which reduces the chance of leaving a corrupted half-written file.

### Path Module

`backend/config/paths.js` uses `path.join` so file paths work on Windows, macOS, and Linux.

### Process Object

`process.env` reads environment variables. `process.uptime()` is returned by the health route. `process.pid` appears in the cluster example.

### Environment Variables

Secrets and per-machine settings live in `.env`, not in source code. The backend loads them with `dotenv`. The frontend exposes browser-safe variables with the `NEXT_PUBLIC_` prefix.

### Streams

Streams read or write data in chunks. They are useful for large files because the whole file does not need to sit in memory.

Run:

```powershell
npm run example:stream
```

### Buffers

Stream chunks are usually buffers. A buffer is raw binary data. Uploads, file copies, and network operations frequently work with buffers internally.

### Error Handling

Async route handlers are wrapped with `asyncHandler`, which sends rejected promises to Express error middleware. `AppError` marks expected user-facing errors such as validation failures and authorization failures.

### Cluster

The cluster example starts multiple worker processes. Each worker can handle HTTP requests, which demonstrates how Node can use multiple CPU cores.

Run:

```powershell
npm run example:cluster
```

### NPM and package.json

Each app has a `package.json`. It lists dependencies and scripts. The root `package.json` adds convenience scripts for installing and running both apps.

## Express.js Concepts

### Express Server

`backend/app.js` creates the Express app, applies global middleware, mounts routers, and starts the server.

### Routing and Express Router

Each route file creates an Express router:

```js
const router = express.Router();
router.post("/login", authController.login);
```

### Route Parameters

`/posts/:id` reads `req.params.id`.

### Query Parameters

`GET /posts?search=node&page=1` reads `req.query.search` and `req.query.page`.

### Request and Response Objects

Controllers read request data from `req.body`, `req.params`, `req.query`, and `req.user`. They send JSON with `res.json(...)`.

### Middleware

Middleware functions run before controllers. Examples include logging, auth, file uploads, and error handling.

### Custom Middleware

`loggerMiddleware` logs method, URL, status code, and response time.

### Error Middleware

`errorHandler` is the final middleware. Express calls it when a route throws or calls `next(error)`.

### Authentication Middleware

`protect` checks the JWT, loads the current user, and attaches the public user to `req.user`.

### REST API Layering

```text
Routes -> Controllers -> Services -> Data Layer
```

This keeps URL wiring, HTTP shape, business rules, and file storage separate.

## Next.js Concepts

### App Router and Layouts

Routes live inside `frontend/app`. `layout.jsx` wraps every page with the navbar, footer, and auth provider.

### Nested and Dynamic Routes

`frontend/app/posts/[id]/page.jsx` is a dynamic route for one post. `frontend/app/posts/[id]/edit/page.jsx` is nested under that post.

### Server and Client Components

Pages without `"use client"` are server components by default. Interactive pages and components add `"use client"` so they can use hooks and browser APIs.

### Loading and Error UI

`frontend/app/loading.jsx` and `frontend/app/error.jsx` provide route-level loading and error states.

### Navigation

The app uses `next/link` for links and `useRouter` for redirects after login, create, update, and delete.

### API Calls

Service modules in `frontend/services` keep Axios calls out of page components.

### Forms

Login, register, profile, create, and edit screens use controlled React form state.

### State Management and Context API

`AuthContext` keeps user and token state available to the whole app.

### Environment Variables

`NEXT_PUBLIC_API_URL` tells the browser where the Express API is running.

### Image Optimization

The home page uses `next/image` for the notebook image. Profile avatars also use `next/image` with the Express upload URL allowed in `next.config.mjs`.

### Middleware Protection

`frontend/middleware.js` redirects unauthenticated users away from protected routes before the page renders.

# API Documentation

Base URL:

```text
http://localhost:5000/api
```

Authenticated requests use:

```text
Authorization: Bearer <token>
```

All responses follow this shape:

```json
{
  "success": true,
  "message": "Optional message",
  "data": {}
}
```

Errors follow this shape:

```json
{
  "success": false,
  "message": "Human-readable error"
}
```

## Health

### GET `/health`

Returns uptime and environment details.

## Auth

### POST `/auth/register`

Creates an account. The first registered user becomes `admin`; later users become `user`.

Body:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "secret123"
}
```

### POST `/auth/login`

Body:

```json
{
  "email": "ada@example.com",
  "password": "secret123"
}
```

### GET `/auth/me`

Protected. Returns the current user from the JWT.

### POST `/auth/logout`

Protected. The server confirms logout. The frontend deletes the token locally.

## Posts

### GET `/posts`

Public. Returns published posts.

Query parameters:

- `search`: searches title, content, category, and tags.
- `category`: filters by exact category.
- `page`: page number, default `1`.
- `limit`: page size, default `6`, max `25`.

Example:

```text
/posts?search=node&category=Backend&page=1&limit=6
```

### GET `/posts/:id`

Public for published posts. Authenticated users can also open their drafts.

### GET `/posts/mine`

Protected. Returns the current user's posts.

Query parameters:

- `status`: `all`, `published`, or `draft`.
- `page`: page number.
- `limit`: page size.

### POST `/posts`

Protected. Creates a post.

Body:

```json
{
  "title": "Learning Express Routing",
  "content": "Express routers keep URL definitions grouped by resource.",
  "category": "Backend",
  "tags": "express,node,routing",
  "status": "published"
}
```

### PUT `/posts/:id`

Protected. Only the author or an admin can update.

Body can include any of:

```json
{
  "title": "Updated title",
  "content": "Updated content with at least ten characters.",
  "category": "Backend",
  "tags": "express,node",
  "status": "draft"
}
```

### DELETE `/posts/:id`

Protected. Only the author or an admin can delete.

## Users

### GET `/users/profile`

Protected. Returns the current user's profile.

### PUT `/users/profile`

Protected. Updates name and bio.

Body:

```json
{
  "name": "Ada Lovelace",
  "bio": "Writing notes about full-stack JavaScript."
}
```

### POST `/users/profile-picture`

Protected. Uploads a profile image with `multipart/form-data`.

Form field:

```text
avatar
```

### GET `/users/dashboard`

Protected. Returns statistics and recent posts for the current user.

### GET `/users`

Admin only. Returns all users without password hashes.

# Assignment 2: Blog System with Authors

This project is a REST API for a blog system using Express, MongoDB, Mongoose, and document relationships. It has separate User and Post models, uses Mongoose references, supports populate, and includes validation, pagination, sorting, update, delete, and like functionality.

## Folder Structure

```text
assignment-2-blog-system
├── src
│   ├── config
│   │   └── database.js
│   ├── controllers
│   │   ├── post.controller.js
│   │   └── user.controller.js
│   ├── middleware
│   │   ├── error-handler.js
│   │   └── not-found.js
│   ├── models
│   │   ├── post.model.js
│   │   └── user.model.js
│   ├── routes
│   │   ├── post.routes.js
│   │   └── user.routes.js
│   ├── utils
│   │   ├── api-error.js
│   │   └── query-options.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Requirements Covered

- User model with name, email, bio, and createdAt.
- Post model with title, content, author reference, createdAt, and likes count.
- User detail endpoint returns the user with all posts.
- Post detail endpoint returns post data with author details using populate.
- Newest-first post sorting by default.
- Pagination for list endpoints.
- Sorting support through query parameters.
- Title validation with minimum 5 characters.
- Content validation with minimum 20 characters.
- Like endpoint increments the likes count.
- Async/await controllers with try-catch.
- Central validation and error handling.

## Setup Steps

1. Open this folder in a terminal.

```bash
cd assignment-2-blog-system
```

2. Install dependencies.

```bash
npm install
```

3. Create the environment file.

```bash
copy .env.example .env
```

4. Make sure MongoDB is running locally.

```bash
mongod
```

5. Start the development server.

```bash
npm run dev
```

6. The API will run at:

```text
http://localhost:6000
```

## Environment Variables

```text
PORT=6000
MONGODB_URI=mongodb://127.0.0.1:27017/blog_system_api
NODE_ENV=development
```

## User Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /health | Check if the API is running |
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get one user with all posts |
| POST | /api/users | Create a user |
| PUT | /api/users/:id | Update a user profile |

## Post Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/posts | Get all posts sorted by newest first |
| GET | /api/posts/:id | Get one post with author details |
| POST | /api/posts | Create a post with an author id |
| PUT | /api/posts/:id | Update a post |
| DELETE | /api/posts/:id | Delete a post |
| PUT | /api/posts/:id/like | Increment post like count |

## Create User Example

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "bio": "Backend developer and technical writer."
}
```

## Create Post Example

```json
{
  "title": "Learning MongoDB",
  "content": "MongoDB is a document database that works very well with Node.js applications.",
  "author": "665f1d9f5a4c7d2a25a9a001"
}
```

## Sorting And Pagination Examples

Get posts sorted by newest first:

```text
GET /api/posts
```

Get page 2 with 10 posts per page:

```text
GET /api/posts?page=2&limit=10
```

Sort posts by likes in descending order:

```text
GET /api/posts?sort=-likes
```

## Relationship Handling

The Post model stores the author's MongoDB ObjectId:

```text
author: ObjectId reference to User
```

When fetching one post, populate is used to return author details:

```text
GET /api/posts/:id
```

When fetching one user, the API returns that user with all posts written by them:

```text
GET /api/users/:id
```

## Response Format

Successful list response:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 0,
    "totalPages": 0
  }
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "details": {
    "title": "Title must contain at least 5 characters"
  }
}
```

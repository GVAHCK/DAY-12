# Assignment 1: User Management System with MongoDB

This project is a REST API for managing users with Express, MongoDB, and Mongoose. It includes schema validation, async controllers, filtering, sorting, pagination, and consistent error responses.

## Folder Structure

```text
assignment-1-user-management
├── src
│   ├── config
│   │   └── database.js
│   ├── controllers
│   │   └── user.controller.js
│   ├── middleware
│   │   ├── error-handler.js
│   │   └── not-found.js
│   ├── models
│   │   └── user.model.js
│   ├── routes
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

- User schema with name, email, age, phone, city, and createdAt.
- Required name validation.
- Unique and valid email validation.
- Age validation from 0 to 150.
- CRUD endpoints for users.
- Filtering using query parameters.
- Pagination using page and limit.
- Sorting using sort.
- Async/await controllers with try-catch.
- Proper HTTP status codes.
- Central validation and error handling.

## Setup Steps

1. Open this folder in a terminal.

```bash
cd assignment-1-user-management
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
http://localhost:5000
```

## Environment Variables

```text
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/user_management_api
NODE_ENV=development
```

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /health | Check if the API is running |
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get one user by id |
| POST | /api/users | Create a new user |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |

## Create User Example

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 25,
  "phone": "9876543210",
  "city": "NYC"
}
```

## Filtering Examples

Get users by age:

```text
GET /api/users?age=25
```

Get users by city:

```text
GET /api/users?city=NYC
```

Get users by name:

```text
GET /api/users?name=alice
```

## Sorting And Pagination Examples

Sort by age in descending order:

```text
GET /api/users?sort=-age
```

Get page 2 with 10 users per page:

```text
GET /api/users?page=2&limit=10
```

Use filtering, sorting, and pagination together:

```text
GET /api/users?city=NYC&sort=-age&page=2&limit=10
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
    "email": "Email must be valid"
  }
}
```

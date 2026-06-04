# Week 3 Day 2 MongoDB And Mongoose Assignments

This folder contains two separate MongoDB and Mongoose API assignments from the Week 3 Day 2 deck. Each assignment is implemented as an independent Express project with its own source code, package file, environment example, and README.

## Project Structure

```text
DAY-12
├── assignment-1-user-management
│   ├── src
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── README.md
├── assignment-2-blog-system
│   ├── src
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── README.md
└── README.md
```

## Assignment 1

The first assignment is a User Management System API. It includes a User schema, validations, CRUD endpoints, filtering, sorting, pagination, async/await, and centralized error handling.

Read the full documentation here:

```text
assignment-1-user-management/README.md
```

## Assignment 2

The second assignment is a Blog System API with authors and posts. It includes User and Post models, author relationships, populate, post likes, validation, pagination, sorting, and centralized error handling.

Read the full documentation here:

```text
assignment-2-blog-system/README.md
```

## How To Run Assignment 1

```bash
cd assignment-1-user-management
npm install
copy .env.example .env
npm run dev
```

Assignment 1 runs on:

```text
http://localhost:5000
```

## How To Run Assignment 2

```bash
cd assignment-2-blog-system
npm install
copy .env.example .env
npm run dev
```

Assignment 2 runs on:

```text
http://localhost:6000
```

## MongoDB Requirement

Both assignments require MongoDB to be running before starting the API.

For local MongoDB, start the database service or run:

```bash
mongod
```

## What Was Done

- Created two separate subfolders for the two assignments.
- Built each assignment as an independent Express and Mongoose project.
- Added clean MVC-style folder organization.
- Added schema validations based on the assignment requirements.
- Added proper CRUD endpoints.
- Added relationship handling with Mongoose populate in the blog assignment.
- Added filtering, sorting, and pagination where required.
- Added centralized not-found and error-handler middleware.
- Added environment examples for easy setup.
- Added detailed README files for both assignments.
# DAY-12

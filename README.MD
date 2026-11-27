# Task Management REST API

## About the Project

A simple RESTful API developed using Node.js and Express.js to manage tasks through CRUD operations.

The application stores task information in an in-memory JavaScript array without using an external database.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Nodemon
- Postman

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- Validate task input
- Handle invalid requests and errors
- Pagination
- Sorting
- Filtering by completion status

## Project Structure

```text
osumare-task-api/
│
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/codewsakp/Osumare-Backend-Task-API-Testing.git
   ```

2. Navigate to the project directory:

   ```bash
   cd osumare-task-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. The API will be available at:

   `http://localhost:3000`

## Task Object Structure

Each task follows the following structure:

```json
{
  "id": 1,
  "title": "Learn Node.js",
  "description": "Understand REST APIs",
  "completed": false
}
```

## API Endpoints

The following URL is used as the base URL before the endpoints:

`http://localhost:3000`

### 1. Create a Task

**Method:** POST

**Endpoint:** `/tasks`

Two tasks were created during testing.

**Request Body:**

```json
{
  "title": "Learn Express.js",
  "description": "Understand REST API development",
  "completed": false
}
```

**Response: 201 Created**

First task:

```json
{
  "message": "Task created successfully.",
  "task": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Understand REST API development",
    "completed": false
  }
}
```

Second task:

```json
{
  "message": "Task created successfully.",
  "task": {
    "id": 2,
    "title": "Learn API testing",
    "description": "Understand REST API development",
    "completed": true
  }
}
```

### 2. Get All Tasks

**Method:** GET

**Endpoint:** `/tasks`

**Response: 200 OK**

Returns the task collection with pagination metadata.

```json
{
  "success": true,
  "pagination": {
    "totalTasks": 2,
    "totalPages": 1,
    "currentPage": 1,
    "limit": 10
  },
  "tasks": [
    {
      "id": 1,
      "title": "Learn Express.js",
      "description": "Understand REST API development",
      "completed": false
    },
    {
      "id": 2,
      "title": "Learn API testing",
      "description": "Understand REST API development",
      "completed": true
    }
  ]
}
```

### 3. Get Task by ID

**Method:** GET

**Endpoint:** `/tasks/2`

**Response: 200 OK**

Returns the task matching the given ID (here id: 2).

```json
{
  "id": 2,
  "title": "Learn API testing",
  "description": "Understand REST API development",
  "completed": true
}
```

### 4. Update a Task

**Method:** PUT

**Endpoint:** `/tasks/1`

**Request Body:**

```json
{
  "title": "Learn Node.js and Express",
  "description": "Complete the internship API assignment",
  "completed": true
}
```

**Response: 200 OK**

```json
{
  "message": "Task updated successfully.",
  "task": {
    "id": 1,
    "title": "Learn Node.js and Express",
    "description": "Complete the internship API assignment",
    "completed": true
  }
}
```

### 5. Delete a Task

**Method:** DELETE

**Endpoint:** `/tasks/1`

**Response: 200 OK**

```json
{
  "message": "Task deleted successfully.",
  "task": {
    "id": 1,
    "title": "Learn Node.js and Express",
    "description": "Complete the internship API assignment",
    "completed": true
  }
}
```

## Pagination, Sorting and Filtering

The GET `/tasks` endpoint also supports pagination, sorting and filtering.

### 1. Pagination

**Request:**

```http
GET /tasks?page=1&limit=5
```

**Response: 200 OK**

```json
{
  "success": true,
  "pagination": {
    "totalTasks": 1,
    "totalPages": 1,
    "currentPage": 1,
    "limit": 5
  },
  "tasks": [
    {
      "id": 2,
      "title": "Learn API testing",
      "description": "Understand REST API development",
      "completed": true
    }
  ]
}
```

### 2. Sorting

**Request:**

```http
GET /tasks?sortBy=title&order=asc
```

**Response: 200 OK**

```json
{
  "success": true,
  "pagination": {
    "totalTasks": 1,
    "totalPages": 1,
    "currentPage": 1,
    "limit": 10
  },
  "tasks": [
    {
      "id": 2,
      "title": "Learn API testing",
      "description": "Understand REST API development",
      "completed": true
    }
  ]
}
```

### 3. Filtering

**Request:**

```http
GET /tasks?completed=true
```

**Response: 200 OK**

```json
{
  "success": true,
  "pagination": {
    "totalTasks": 1,
    "totalPages": 1,
    "currentPage": 1,
    "limit": 10
  },
  "tasks": [
    {
      "id": 2,
      "title": "Learn API testing",
      "description": "Understand REST API development",
      "completed": true
    }
  ]
}
```

### 4. Combined Pagination, Sorting and Filtering

**Request:**

```http
GET /tasks?page=1&limit=5&sortBy=title&order=desc&completed=false
```

**Response: 200 OK**

```json
{
  "success": true,
  "pagination": {
    "totalTasks": 0,
    "totalPages": 0,
    "currentPage": 1,
    "limit": 5
  },
  "tasks": []
}
```

**Supported Sorting Options:**

- Sorting fields: `id`, `title`
- Sorting orders: `asc`, `desc`

## Error Handling

If an update request is made without the required body contents, the API returns a validation error.

**Example:**

**Request:**

```http
PUT /tasks/1
```

**Response: 400 Bad Request**

```json
{
  "message": "Title and description are required and must be non-empty strings."
}
```

If a task with the requested ID does not exist, the API returns:

**Example:**

**Request:**

```http
GET /tasks/1
```

**Response: 404 Not Found**

```json
{
  "message": "Task not found."
}
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input or request |
| 404 | Task or route not found |
| 500 | Internal server error |

## Validation

- Title is required.
- Description is required.
- Title and description cannot be empty.
- Completed must be a boolean when supplied.
- Invalid task IDs are rejected.

## Storage

Tasks are stored in a JavaScript array.

Data is temporary and resets whenever the server restarts.

## Testing

The APIs are tested using Postman.

**Base URL:**

`http://localhost:3000`

## Author

**Sakshi J Patil**


# Task Management REST API

## About the Project

A simple RESTful API developed using Node.js and Express.js
to manage tasks through CRUD operations.

The application stores task information in an in-memory
JavaScript array without using an external database.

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

osumare-task-api/
|
|-- server.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- .gitignore

## Installation and Setup

1. Clone the repository.
   git clone https://github.com/codewsakp/Osumare-Backend-Task-API-Testing.

2. Navigate to the project directory.
   cd osumare-task-api

3. Install dependencies.
    npm start
   npm install

4. Start the development server.
   npm run dev

5. The API will be available at:
   http://localhost:3000

## Task Object Structure
{
  "id": 1,
  "title": "Learn Node.js",
  "description": "Understand REST APIs",
  "completed": false
}

## API Endpoints
Following url is used as the base URL before the endpoints: 
http://localhost:3000

### 1. Create a Task
(created 2 tasks)
POST:  /tasks

Request Body:
{
  "title": "Learn Express.js",

  "description": "Understand REST API development",

  "completed": false
}

Response: 201 Created
{
  "message": "Task created successfully.",
  "task": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Understand REST API development",
    "completed": false
  }
}
{
    "message": "Task created successfully.",
    "task": {
        "id": 2,
        "title": "Learn API testing",
        "description": "Understand REST API development",
        "completed": true
    }
}

### 2. Get All Tasks
GET: /tasks

Response: 200 OK
Returns the task collection with pagination metadata.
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

### 3. Get Task by ID

GET /tasks/2

Response: 200 OK
Returns the task matching the given ID (here id:2).
{
    "id": 2,
    "title": "Learn API testing",
    "description": "Understand REST API development",
    "completed": true
}

### 4. Update a Task

PUT /tasks/1

Request Body:

{
  "title": "Learn Node.js and Express",
  "description": "Complete the internship API assignment",
  "completed": true
}

Response: 200 OK
{
    "message": "Task updated successfully.",
    "task": {
        "id": 1,
        "title": "Learn Node.js and Express",
        "description": "Complete the internship API assignment",
        "completed": true
    }
}

### 5. Delete a Task
DELETE /tasks/1

Response: 200 OK
{
    "message": "Task deleted successfully.",
    "task": {
        "id": 1,
        "title": "Learn Node.js and Express",
        "description": "Complete the internship API assignment",
        "completed": true
    }
}

## Pagination, Sorting and Filtering
Pagination:
GET /tasks?page=1&limit=5

Response: 200 OK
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

Sorting:
GET /tasks?sortBy=title&order=asc

Response: 200 OK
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

Filtering:
GET /tasks?completed=true

Response: 200 OK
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

Combined:
GET /tasks?page=1&limit=5&sortBy=title&order=desc&completed=false

Response: 200 OK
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

Sorting fields are supported by: id, title.
Sorting orders are supported by: asc, desc.

### If not given any body contents for update query of any tasks it shows incorrect entry
GET: http://localhost:3000/tasks/1
Response code: 404 Not Found
{
    "message": "Task not found."
}

## HTTP Status Codes
200 - Successful request
201 - Resource created
400 - Invalid input or request
404 - Task or route not found
500 - Internal server error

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

Base URL:
http://localhost:3000

## Author
Sakshi J Patil

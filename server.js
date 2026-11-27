
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// Temporary in-memory storage
let tasks = [];
let nextId = 1;

// Validate task input
function validateTask(req, res, next) {
    const { title, description } = req.body;

    if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim()
    ) {
        return res.status(400).json({
            message: "Title and description are required and must be non-empty strings."
        });
    }

    if (
        req.body.completed !== undefined &&
        typeof req.body.completed !== "boolean"
    ) {
        return res.status(400).json({
            message: "Completed must be a boolean value."
        });
    }

    next();
}

// GET /tasks - Retrieve all tasks

app.get("/tasks", (req, res) => {
    // Read query parameters
    const {
        page = 1,
        limit = 10,
        sortBy = "id",
        order = "asc",
        completed
    } = req.query;

    // Validate pagination values
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
        !Number.isInteger(pageNumber) ||
        !Number.isInteger(limitNumber) ||
        pageNumber < 1 ||
        limitNumber < 1 ||
        limitNumber > 100
    ) {
        return res.status(400).json({
            message: "Page must be positive and limit must be between 1 and 100."
        });
    }

    // Validate sorting options
    const allowedFields = ["id", "title"];
    const allowedOrders = ["asc", "desc"];

    if (
        !allowedFields.includes(sortBy) ||
        !allowedOrders.includes(order)
    ) {
        return res.status(400).json({
            message: "Invalid sorting field or order."
        });
    }

    // Filter tasks by completion status
    let result = [...tasks];

    if (completed !== undefined) {
        if (completed !== "true" && completed !== "false") {
            return res.status(400).json({
                message: "Completed filter must be true or false."
            });
        }

        result = result.filter(
            task => task.completed === (completed === "true")
        );
    }

    // Sort the tasks
    result.sort((a, b) => {
        let comparison;

        if (sortBy === "title") {
            comparison = a.title.localeCompare(b.title);
        } else {
            comparison = a.id - b.id;
        }

        return order === "asc" ? comparison : -comparison;
    });

    // Apply pagination
    const totalTasks = result.length;
    const totalPages = Math.ceil(totalTasks / limitNumber);
    const startIndex = (pageNumber - 1) * limitNumber;

    const paginatedTasks = result.slice(
        startIndex,
        startIndex + limitNumber
    );

    // Send response
    res.status(200).json({
        success: true,
        pagination: {
            totalTasks,
            totalPages,
            currentPage: pageNumber,
            limit: limitNumber
        },
        tasks: paginatedTasks
    });
});


// GET /tasks/:id - Retrieve a task by ID
app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid task ID."
        });
    }

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found."
        });
    }

    res.status(200).json(task);
});

// POST /tasks - Create a new task
app.post("/tasks", validateTask, (req, res) => {
    const newTask = {
        id: nextId++,
        title: req.body.title.trim(),
        description: req.body.description.trim(),
        completed: req.body.completed ?? false
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully.",
        task: newTask
    });
});

// PUT /tasks/:id - Update an existing task
app.put("/tasks/:id", validateTask, (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid task ID."
        });
    }

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found."
        });
    }

    tasks[taskIndex] = {
        id: id,
        title: req.body.title.trim(),
        description: req.body.description.trim(),
        completed: req.body.completed ?? false
    };

    res.status(200).json({
        message: "Task updated successfully.",
        task: tasks[taskIndex]
    });
});

// DELETE /tasks/:id - Delete a task
app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid task ID."
        });
    }

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found."
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.status(200).json({
        message: "Task deleted successfully.",
        task: deletedTask
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
});

// Centralized error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON request body."
        });
    }

    res.status(500).json({
        message: "Internal server error."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Task API running at http://localhost:${PORT}`);
});
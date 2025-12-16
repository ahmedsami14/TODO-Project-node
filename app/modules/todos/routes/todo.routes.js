const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todo.controller');
const { validateCreateTodo, validateUpdateTodo } = require('../validators/todo.validator');
const authMiddleware = require('../../../core/middleware/auth.middleware');

// All routes require authentication
router.use(authMiddleware);

// Get all todos (with optional filter: ?completed=true/false)
router.get('/', todoController.getTodos);

// Get single todo by ID
router.get('/:id', todoController.getTodoById);

// Create new todo
router.post('/', validateCreateTodo, todoController.createTodo);

// Update todo
router.put('/:id', validateUpdateTodo, todoController.updateTodo);

// Delete todo
router.delete('/:id', todoController.deleteTodo);

module.exports = router;


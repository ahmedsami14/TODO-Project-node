const todoService = require('../services/todo.service');
const { parsePaginationParams, formatPaginationResponse } = require('../../../core/helpers/pagination.helper');

const createTodo = async (req, res, next) => {
  try {
    const todo = await todoService.createTodo(req.body, req.user.id);

    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: todo
    });
  } catch (error) {
    next(error);
  }
};

const getTodos = async (req, res, next) => {
  try {
    // Parse pagination parameters
    const { page, limit, offset } = parsePaginationParams(req.query, {
      defaultPage: 1,
      defaultLimit: 10,
      maxLimit: 100
    });

    // Get todos with pagination
    const { todos, total } = await todoService.getTodos(req.user.id, req.query, {
      limit,
      offset
    });

    // Format response with pagination
    const response = formatPaginationResponse(todos, page, limit, total);

    res.status(200).json({
      success: true,
      ...response
    });
  } catch (error) {
    next(error);
  }
};

const getTodoById = async (req, res, next) => {
  try {
    const todo = await todoService.getTodoById(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const todo = await todoService.updateTodo(
      req.params.id,
      req.user.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Todo updated successfully',
      data: todo
    });
  } catch (error) {
    next(error);
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    await todoService.deleteTodo(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo
};


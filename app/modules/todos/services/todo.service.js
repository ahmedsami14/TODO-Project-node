const Todo = require('../models/todo.model');
const { Op } = require('sequelize');

const createTodo = async (todoData, userId) => {
  const todo = await Todo.create({
    ...todoData,
    userId
  });

  return todo;
};

const getTodos = async (userId, filters = {}, pagination = {}) => {
  const where = { userId };

  // Filter by completed status if provided
  if (filters.completed !== undefined) {
    where.completed = filters.completed === 'true';
  }

  // Pagination options
  const { limit, offset } = pagination;

  // Get total count for pagination
  const total = await Todo.count({ where });

  // Get paginated todos
  const todos = await Todo.findAll({
    where,
    order: [['createdAt', 'DESC']],
    attributes: { exclude: ['userId'] },
    limit: limit ? parseInt(limit) : undefined,
    offset: offset ? parseInt(offset) : undefined
  });

  return {
    todos,
    total
  };
};

const getTodoById = async (todoId, userId) => {
  const todo = await Todo.findOne({
    where: {
      id: todoId,
      userId
    }
  });

  if (!todo) {
    throw new Error('Todo not found');
  }

  return todo;
};

const updateTodo = async (todoId, userId, updateData) => {
  const [affectedRows] = await Todo.update(updateData, {
    where: {
      id: todoId,
      userId
    }
  });

  if (affectedRows === 0) {
    throw new Error('Todo not found');
  }

  // Return updated todo
  const todo = await Todo.findOne({
    where: {
      id: todoId,
      userId
    }
  });

  return todo;
};

const deleteTodo = async (todoId, userId) => {
  const deletedRows = await Todo.destroy({
    where: {
      id: todoId,
      userId
    }
  });

  if (deletedRows === 0) {
    throw new Error('Todo not found');
  }

  return { deleted: true };
};

module.exports = {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo
};


const Todo = require('../models/Todo');
const AppError = require('../utils/AppError');

// CREATE TODO
module.exports.createTodo = async (req, res, next) => {
  try {
    const { title, description, completed } = req.body;

    // Validation
    if (!title || typeof title !== 'string' || !title.trim()) {
      throw new AppError('Valid title is required', 400);
    }

    if (description !== undefined && typeof description !== 'string') {
      throw new AppError('Description must be a string', 400);
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      throw new AppError('Completed must be a boolean', 400);
    }

    const todo = await Todo.create({
      title,
      description,
      completed
    });

    return res.status(201).json({
      success: true,
      data: todo
    });

  } catch (error) {
    return next(error);
  }
};


// GET ALL TODOS
module.exports.getTodos = async (req, res, next) => {
  try {
    const {page, limit} = req.query
    const {sort, order} = req.query


    const sortOption = ['createdAt', 'title', 'updatedAt'].includes(sort)? sort: 'createdAt'

    const sortorder = order === 'asc'? 1 :-1;

    const sortField ={
      [sortOption]:sortorder
    }
    const { completed } = req.query;

    const filter ={}

    if(completed !== undefined){
      filter.completed = completed ==='true'
    }


    const pageNum = Number(page) || 1
    const limitNumber = Number(limit) || 10;

      const skip = (pageNum-1) * limitNumber

const todos = await Todo.find(filter)
  .sort(sortField)
  .skip(skip)
  .limit(limitNumber);


    return res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });

  } catch (error) {
    return next(error);
  }
};


// GET SINGLE TODO
module.exports.getTodoById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findById(id);

    if (!todo) {
      throw new AppError('Todo not found', 404);
    }

    return res.status(200).json({
      success: true,
      data: todo
    });

  } catch (error) {
    return next(error);
  }
};


// UPDATE TODO
module.exports.updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Validation
    if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
      throw new AppError('Invalid title', 400);
    }

    if (description !== undefined && typeof description !== 'string') {
      throw new AppError('Description must be a string', 400);
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      throw new AppError('Completed must be a boolean', 400);
    }

    const updates = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (completed !== undefined) updates.completed = completed;

    const todo = await Todo.findByIdAndUpdate(
      id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!todo) {
      throw new AppError('Todo not found', 404);
    }

    return res.status(200).json({
      success: true,
      data: todo
    });

  } catch (error) {
    return next(error);
  }
};


// DELETE TODO
module.exports.deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      throw new AppError('Todo not found', 404);
    }

    return res.status(200).json({
      success: true,
      message: 'Todo deleted successfully'
    });

  } catch (error) {
    return next(error);
  }
};

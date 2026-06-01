const Task = require('../models/Task');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildSearchFilter } = require('../utils/query');

const buildScope = (req) => (req.user.role === 'admin' ? {} : { user: req.user.id });

const createTask = asyncHandler(async (req, res) => {
  const { title, priority, dueDate, status } = req.body;
  if (!title) return res.status(400).json({ message: 'Title is required' });

  const task = await Task.create({
    user: req.user.id,
    title,
    priority,
    dueDate,
    status,
  });

  return res.status(201).json(task);
});

const getTasks = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req);
  const filter = { ...buildScope(req) };

  if (req.query.status) filter.status = req.query.status;
  if (req.query.priority) filter.priority = req.query.priority;

  const searchFilter = buildSearchFilter(req, ['title']);
  const finalFilter = searchFilter && Object.keys(searchFilter).length ? { $and: [filter, searchFilter] } : filter;

  const [total, items] = await Promise.all([
    Task.countDocuments(finalFilter),
    Task.find(finalFilter).sort({ createdAt: -1 }).skip(skip).limit(limit),
  ]);

  return res.json({ page, limit, total, pages: Math.ceil(total / limit), items });
});

const updateTask = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const task = await Task.findOneAndUpdate(query, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  return res.json(task);
});

const deleteTask = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const task = await Task.findOneAndDelete(query);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  return res.json({ message: 'Task deleted' });
});

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};

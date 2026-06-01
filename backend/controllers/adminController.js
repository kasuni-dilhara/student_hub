const User = require('../models/User');
const Task = require('../models/Task');
const Assignment = require('../models/Assignment');
const Note = require('../models/Note');
const asyncHandler = require('../utils/asyncHandler');

const listUsers = asyncHandler(async (req, res) => {
  const search = (req.query.search || '').trim();
  const query = search
    ? {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { university: { $regex: search, $options: 'i' } },
        ],
      }
    : {};

  const users = await User.find(query).select('-password').sort({ createdAt: -1 });
  return res.json(users);
});

const disableUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true }
  ).select('-password');

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.json(user);
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.json({ message: 'User deleted' });
});

const stats = asyncHandler(async (req, res) => {
  const [totalUsers, activeUsers, totalTasks, totalAssignments, totalNotes] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ isActive: true }),
    Task.countDocuments(),
    Assignment.countDocuments(),
    Note.countDocuments(),
  ]);

  const newRegistrations = await User.countDocuments({
    createdAt: {
      $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    },
  });

  return res.json({
    totalUsers,
    activeUsers,
    totalTasks,
    totalAssignments,
    totalNotes,
    newRegistrations,
  });
});

module.exports = {
  listUsers,
  disableUser,
  deleteUser,
  stats,
};
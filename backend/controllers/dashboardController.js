const Task = require('../models/Task');
const Assignment = require('../models/Assignment');
const Note = require('../models/Note');
const Timetable = require('../models/Timetable');
const GpaEntry = require('../models/GpaEntry');
const asyncHandler = require('../utils/asyncHandler');
const { calculateGpa } = require('../utils/gpa');

const dayOrder = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

const dashboard = asyncHandler(async (req, res) => {
  const userFilter = { user: req.user.id };
  const now = new Date();
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);

  const [tasks, assignments, notes, timetable, gpaEntries] = await Promise.all([
    Task.find(userFilter).sort({ dueDate: 1, createdAt: -1 }),
    Assignment.find(userFilter).sort({ dueDate: 1, createdAt: -1 }),
    Note.countDocuments(userFilter),
    Timetable.find(userFilter).sort({ createdAt: -1 }),
    GpaEntry.find(userFilter),
  ]);

  const todayName = dayOrder[now.getDay()];
  const todaysTasks = tasks.filter((task) => {
    if (!task.dueDate) {
      return false;
    }

    const dueDate = new Date(task.dueDate);
    return dueDate >= startOfToday && dueDate <= endOfToday;
  });
  const upcomingTasks = tasks
    .filter((task) => task.status !== 'completed')
    .slice(0, 5);
  const upcomingAssignments = assignments
    .filter((assignment) => assignment.status !== 'submitted')
    .slice(0, 5);
  const nextClasses = timetable.filter((entry) => entry.day.toLowerCase() === todayName).slice(0, 5);
  const completedTasks = tasks.filter((task) => task.status === 'completed').length;
  const pendingTasks = tasks.filter((task) => task.status !== 'completed').length;

  return res.json({
    todaysTasks,
    upcomingTasks,
    upcomingAssignments,
    nextClasses,
    gpaSummary: {
      currentGpa: calculateGpa(gpaEntries),
      totalEntries: gpaEntries.length,
    },
    quickStats: {
      totalTasks: tasks.length,
      completedTasks,
      pendingTasks,
      pendingAssignments: assignments.filter((assignment) => assignment.status !== 'submitted').length,
      notesCount: notes,
    },
  });
});

module.exports = {
  dashboard,
};
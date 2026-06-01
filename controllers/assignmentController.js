const Assignment = require('../models/Assignment');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildSearchFilter } = require('../utils/query');

const buildScope = (req) => (req.user.role === 'admin' ? {} : { user: req.user.id });

const createAssignment = asyncHandler(async (req, res) => {
  const { subject, title, dueDate, status } = req.body;
  if (!subject || !title) return res.status(400).json({ message: 'Subject and title are required' });

  const assignment = await Assignment.create({
    user: req.user.id,
    subject,
    title,
    dueDate,
    status,
  });

  return res.status(201).json(assignment);
});

const getAssignments = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req);
  const filter = { ...buildScope(req) };
  if (req.query.status) filter.status = req.query.status;

  const searchFilter = buildSearchFilter(req, ['subject', 'title']);
  const finalFilter = searchFilter && Object.keys(searchFilter).length ? { $and: [filter, searchFilter] } : filter;

  const [total, items] = await Promise.all([
    Assignment.countDocuments(finalFilter),
    Assignment.find(finalFilter).sort({ createdAt: -1 }).skip(skip).limit(limit),
  ]);

  return res.json({ page, limit, total, pages: Math.ceil(total / limit), items });
});

const updateAssignment = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const assignment = await Assignment.findOneAndUpdate(query, req.body, {
    new: true,
    runValidators: true,
  });

  if (!assignment) {
    return res.status(404).json({ message: 'Assignment not found' });
  }

  return res.json(assignment);
});

const deleteAssignment = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const assignment = await Assignment.findOneAndDelete(query);

  if (!assignment) {
    return res.status(404).json({ message: 'Assignment not found' });
  }

  return res.json({ message: 'Assignment deleted' });
});

module.exports = {
  createAssignment,
  getAssignments,
  updateAssignment,
  deleteAssignment,
};

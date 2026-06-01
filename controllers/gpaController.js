const GpaEntry = require('../models/GpaEntry');
const asyncHandler = require('../utils/asyncHandler');
const { calculateGpa, getGradePoints } = require('../utils/gpa');
const { getPagination, buildSearchFilter } = require('../utils/query');

const buildScope = (req) => (req.user.role === 'admin' ? {} : { user: req.user.id });

const createGpaEntry = asyncHandler(async (req, res) => {
  const { subject, credits, grade } = req.body;
  if (!subject || credits == null || !grade) return res.status(400).json({ message: 'Subject, credits and grade are required' });

  const entry = await GpaEntry.create({
    user: req.user.id,
    subject,
    credits,
    grade,
  });

  return res.status(201).json(entry);
});

const getGpaEntries = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req);
  const filter = { ...buildScope(req) };

  const searchFilter = buildSearchFilter(req, ['subject', 'grade']);
  const finalFilter = searchFilter && Object.keys(searchFilter).length ? { $and: [filter, searchFilter] } : filter;

  const [total, entries] = await Promise.all([
    GpaEntry.countDocuments(finalFilter),
    GpaEntry.find(finalFilter).sort({ createdAt: -1 }).skip(skip).limit(limit),
  ]);

  const gpa = calculateGpa(entries);

  return res.json({ page, limit, total, pages: Math.ceil(total / limit), entries, gpa });
});

const getGpaSummary = asyncHandler(async (req, res) => {
  const entries = await GpaEntry.find(buildScope(req));
  const totalCredits = entries.reduce((sum, entry) => sum + (Number(entry.credits) || 0), 0);
  const totalPoints = entries.reduce(
    (sum, entry) => sum + (Number(entry.credits) || 0) * getGradePoints(entry.grade),
    0
  );
  const gpa = totalCredits ? Number((totalPoints / totalCredits).toFixed(2)) : 0;

  return res.json({
    totalEntries: entries.length,
    totalCredits,
    gpa,
  });
});

const updateGpaEntry = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const entry = await GpaEntry.findOneAndUpdate(query, req.body, {
    new: true,
    runValidators: true,
  });

  if (!entry) {
    return res.status(404).json({ message: 'GPA entry not found' });
  }

  return res.json(entry);
});

const deleteGpaEntry = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const entry = await GpaEntry.findOneAndDelete(query);

  if (!entry) {
    return res.status(404).json({ message: 'GPA entry not found' });
  }

  return res.json({ message: 'GPA entry deleted' });
});

module.exports = {
  createGpaEntry,
  getGpaEntries,
  getGpaSummary,
  updateGpaEntry,
  deleteGpaEntry,
};

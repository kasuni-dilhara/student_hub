const Timetable = require('../models/Timetable');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildSearchFilter } = require('../utils/query');

const buildScope = (req) => (req.user.role === 'admin' ? {} : { user: req.user.id });

const createTimetableEntry = asyncHandler(async (req, res) => {
  const { subject, day, startTime, endTime } = req.body;
  if (!subject || !day || !startTime || !endTime) return res.status(400).json({ message: 'Subject, day, startTime and endTime are required' });

  const entry = await Timetable.create({
    user: req.user.id,
    subject,
    day,
    startTime,
    endTime,
  });

  return res.status(201).json(entry);
});

const getTimetableEntries = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req);
  const filter = { ...buildScope(req) };
  if (req.query.day) filter.day = req.query.day;

  const searchFilter = buildSearchFilter(req, ['subject', 'day']);
  const finalFilter = searchFilter && Object.keys(searchFilter).length ? { $and: [filter, searchFilter] } : filter;

  const [total, items] = await Promise.all([
    Timetable.countDocuments(finalFilter),
    Timetable.find(finalFilter).sort({ createdAt: -1 }).skip(skip).limit(limit),
  ]);

  return res.json({ page, limit, total, pages: Math.ceil(total / limit), items });
});

const updateTimetableEntry = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const entry = await Timetable.findOneAndUpdate(query, req.body, {
    new: true,
    runValidators: true,
  });

  if (!entry) {
    return res.status(404).json({ message: 'Timetable entry not found' });
  }

  return res.json(entry);
});

const deleteTimetableEntry = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const entry = await Timetable.findOneAndDelete(query);

  if (!entry) {
    return res.status(404).json({ message: 'Timetable entry not found' });
  }

  return res.json({ message: 'Timetable entry deleted' });
});

module.exports = {
  createTimetableEntry,
  getTimetableEntries,
  updateTimetableEntry,
  deleteTimetableEntry,
};

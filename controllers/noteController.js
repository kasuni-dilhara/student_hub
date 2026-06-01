const Note = require('../models/Note');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildSearchFilter } = require('../utils/query');

const buildScope = (req) => (req.user.role === 'admin' ? {} : { user: req.user.id });

const createNote = asyncHandler(async (req, res) => {
  const { title, content, subject } = req.body;
  if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });

  const note = await Note.create({
    user: req.user.id,
    title,
    content,
    subject,
  });

  return res.status(201).json(note);
});

const getNotes = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req);
  const filter = { ...buildScope(req) };

  const searchFilter = buildSearchFilter(req, ['title', 'content', 'subject']);
  const finalFilter = searchFilter && Object.keys(searchFilter).length ? { $and: [filter, searchFilter] } : filter;

  const [total, items] = await Promise.all([
    Note.countDocuments(finalFilter),
    Note.find(finalFilter).sort({ createdAt: -1 }).skip(skip).limit(limit),
  ]);

  return res.json({ page, limit, total, pages: Math.ceil(total / limit), items });
});

const updateNote = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const note = await Note.findOneAndUpdate(query, req.body, {
    new: true,
    runValidators: true,
  });

  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }

  return res.json(note);
});

const deleteNote = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, ...buildScope(req) };
  const note = await Note.findOneAndDelete(query);

  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }

  return res.json({ message: 'Note deleted' });
});

module.exports = {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
};

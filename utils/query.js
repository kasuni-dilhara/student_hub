const getPagination = (req) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

const buildSearchFilter = (req, fields = []) => {
  const search = (req.query.search || '').trim();
  if (!search || !fields.length) return {};

  const regex = { $regex: search, $options: 'i' };
  return { $or: fields.map((f) => ({ [f]: regex })) };
};

module.exports = {
  getPagination,
  buildSearchFilter,
};

const bcrypt = require('bcrypt');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.json(user);
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, university, degree, year } = req.body;

  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  user.name = name ?? user.name;
  user.university = university ?? user.university;
  user.degree = degree ?? user.degree;
  user.year = year ?? user.year;

  const updated = await user.save();

  return res.json({
    id: updated._id,
    name: updated.name,
    email: updated.email,
    university: updated.university,
    degree: updated.degree,
    year: updated.year,
    role: updated.role,
    isActive: updated.isActive,
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Current password and new password are required' });
  }

  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: 'Current password is incorrect' });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  return res.json({ message: 'Password updated successfully' });
});

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
};
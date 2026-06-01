const gradeScale = {
  'A+': 4.0,
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  'C-': 1.7,
  'D+': 1.3,
  D: 1.0,
  F: 0,
};

const getGradePoints = (grade) => {
  if (!grade) {
    return 0;
  }

  const normalized = String(grade).trim().toUpperCase();
  return gradeScale[normalized] ?? 0;
};

const calculateGpa = (entries) => {
  if (!entries.length) {
    return 0;
  }

  let totalCredits = 0;
  let totalPoints = 0;

  for (const entry of entries) {
    const credits = Number(entry.credits) || 0;
    const points = getGradePoints(entry.grade);
    totalCredits += credits;
    totalPoints += credits * points;
  }

  if (!totalCredits) {
    return 0;
  }

  return Number((totalPoints / totalCredits).toFixed(2));
};

module.exports = {
  getGradePoints,
  calculateGpa,
};

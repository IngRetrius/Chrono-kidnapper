const Progress = require("./progress.model");
const User = require("../auth/auth.model");

const getOrCreateProgress = async (userId) => {
  let progress = await Progress.findOne({ userId });
  if (!progress) progress = await Progress.create({ userId });
  return progress;
};

const getUserProgress = async (userId) => {
  const progress = await getOrCreateProgress(userId);

  const bestByLevel = {};
  for (const record of progress.levelHistory) {
    if (bestByLevel[record.level] === undefined || record.score > bestByLevel[record.level]) {
      bestByLevel[record.level] = record.score;
    }
  }

  return {
    currentLevel: progress.currentLevel,
    levelHistory: progress.levelHistory,
    bestScoresByLevel: bestByLevel,
  };
};

const submitLevelScore = async (userId, { level, score }) => {
  if (typeof score !== "number" || score < 0 || score > 5) {
    throw Object.assign(new Error("Score must be a number between 0 and 5"), { statusCode: 400 });
  }
  if (typeof level !== "number" || level < 1) {
    throw Object.assign(new Error("Level must be a positive number"), { statusCode: 400 });
  }

  const progress = await getOrCreateProgress(userId);

  progress.levelHistory.push({ level, score, completedAt: new Date() });

  if (score > 0 && level === progress.currentLevel) {
    progress.currentLevel = level + 1;
  }

  await progress.save();

  const bestByLevel = {};
  for (const record of progress.levelHistory) {
    if (bestByLevel[record.level] === undefined || record.score > bestByLevel[record.level]) {
      bestByLevel[record.level] = record.score;
    }
  }
  const totalScore = Object.values(bestByLevel).reduce((acc, s) => acc + s, 0);
  await User.findByIdAndUpdate(userId, { score: totalScore });

  return {
    currentLevel: progress.currentLevel,
    submittedRecord: { level, score },
    bestScoresByLevel: bestByLevel,
    totalScore,
  };
};

module.exports = { getUserProgress, submitLevelScore };

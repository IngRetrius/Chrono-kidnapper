const progressService = require("./progress.service");
const { success } = require("../shared/utils/response");

const getProgress = async (req, res, next) => {
  try {
    const data = await progressService.getUserProgress(req.user._id);
    success(res, data, "Progress retrieved");
  } catch (err) {
    next(err);
  }
};

const submitLevelScore = async (req, res, next) => {
  try {
    const { level, score } = req.body;
    const data = await progressService.submitLevelScore(req.user._id, { level, score });
    success(res, data, "Score submitted");
  } catch (err) {
    next(err);
  }
};

module.exports = { getProgress, submitLevelScore };

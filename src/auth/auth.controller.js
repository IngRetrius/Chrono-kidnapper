const authService = require("./auth.service");
const { success } = require("../shared/utils/response");

const register = async (req, res, next) => {
  try {
    const { nickname, email, password, birthdate } = req.body;
    const data = await authService.register({ nickname, email, password, birthdate });
    success(res, data, "User registered successfully", 201);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await authService.login({ email, password });
    success(res, data, "Login successful");
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.user._id);
    success(res, user, "User profile retrieved");
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe };

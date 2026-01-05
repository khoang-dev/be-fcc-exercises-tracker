const userController = require("./userController");
const exerciseController = require("./exerciseController");

module.exports = {
  ...userController,
  ...exerciseController,
}; 
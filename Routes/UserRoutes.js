const express = require("express");
const Router = express.Router();
const {
  REGISTER_USER,
  LOGIN,
  FORGOT_PASSWORD,
} = require("../Controllers/UserControllers");

Router.route("/register").post(REGISTER_USER);
Router.route("/login").post(LOGIN);
Router.route("/forgot").put(FORGOT_PASSWORD);

module.exports = Router;

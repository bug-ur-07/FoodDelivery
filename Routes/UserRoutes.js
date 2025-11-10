const express = require("express");
const Router = express.Router();
const {
  REGISTER_USER,
  LOGIN,
  FORGOT_PASSWORD,
} = require("../Controllers/UserControllers");
const {IMAGE_UPLOAD} = require('../Controllers/UserControllers');
const upload = require('../Config/multerconfig')

Router.route("/register").post(REGISTER_USER);
Router.route("/login").post(LOGIN);
Router.route("/forgot").put(FORGOT_PASSWORD);
Router.route("/food").post(upload.array("images" , 4),IMAGE_UPLOAD);



module.exports = Router;

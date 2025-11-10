const express = require("express");
const APP = express();
const dotEnv = require("dotenv");
const UserRoutes = require("./Routes/UserRoutes");
const DataBase = require("./Config/data");
dotEnv.config();
APP.use(express.json());
DataBase();
APP.use("/user", UserRoutes);
APP.use("/uploads", express.static("uploads"));


APP.get("/", (req, res) => {
  res.send("trails");
});

APP.listen(process.env.PORT, (req, res) => {
  console.log(`server is running ${process.env.PORT}`);
});

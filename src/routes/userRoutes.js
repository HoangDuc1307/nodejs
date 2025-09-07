const express = require("express");
const { getUser, getAccount } = require("../controllers/userController");

const routerAPI = express.Router();

routerAPI.get("/user", getUser);
routerAPI.get("/account", getAccount);

module.exports = routerAPI;
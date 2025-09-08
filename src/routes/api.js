const express = require('express');
const userRoutes = require('./userRoutes');
const loginRouter = require('./loginRouter');
const productRouter = require('./productRouter');
const auth = require('../middleware/auth');
const categoryConfigRouter = require('./categoryConfigRouter');
const routerAPI = express.Router();


routerAPI.all("*", auth)

routerAPI.get("/", (req, res) => {
    return res.status(200).json("Hello from API");
});

routerAPI.use("/", userRoutes);
routerAPI.use("/", loginRouter);
routerAPI.use("/product", productRouter);
routerAPI.use("/category-config", categoryConfigRouter);






module.exports = routerAPI; 
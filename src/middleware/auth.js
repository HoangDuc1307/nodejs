require('dotenv').config();
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {

    const whileList = ["/", "/register", "/login"];
    if (whileList.find(item => '/v1/api' + item === req.originalUrl)) {
        next()
    } else {
        if (req.headers && req.headers.authorization) {
            const token = req.headers.authorization.split(" ")[1];
            // Verify the token
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                req.user = {
                    email: decoded.email,
                    name: decoded.name,
                    createby: "hoidanit"
                }
                console.log("Token:", decoded);
                next();
            } catch (error) {
                return res.status(401).json({
                    message: "token hết hạn hoặc không hợp lệ"
                })
            }
        } else {
            return res.status(401).json({
                message: "bạn chưa truyền access token hoặc access token hết hạn"
            })
        }
    }
}

module.exports = auth;
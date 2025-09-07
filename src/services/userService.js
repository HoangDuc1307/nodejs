const User = require("../models/user");
require("dotenv").config();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const saltRounds = 10;



const createUserService = async (name, email, password) => {
    try {
        //check user exists
        const user = await User.findOne({ email });
        if (user) {
            return null;
        }
        //hash user password
        const hashPassword = await bcrypt.hash(password, saltRounds)
        //save user to database
        let result = await User.create({
            name: name,
            email: email,
            password: hashPassword,
            role: "ABC"
        })
        return result;

    } catch (error) {
        console.log(error);
        return null;
    }
}

const loginService = async (email, password) => {
    try {
        //fetch user by email
        const user = await User.findOne({ email: email });
        if (user) {
            //compare password
            const isMatchPassword = await bcrypt.compare(password, user.password);
            if (!isMatchPassword) {
                return {
                    EC: 2,
                    EM: "Email/Mật khẩu không đúng"
                };
            } else {
                //create an access token or
                const payload = {
                    email: user.email,
                    name: user.name,
                }
                const accessToken = jwt.sign(
                    payload,
                    process.env.JWT_SECRET,
                    { expiresIn: process.env.JWT_EXPIRE }
                );
                return {
                    EC: 0,
                    accessToken,
                    user: {
                        email: user.email,
                        name: user.name,
                    }
                }
            }
        } else {
            return {
                EC: 1,
                EM: "Email không tồn tại trong hệ thống"
            };
        }
    } catch (error) {
        console.log(error);
        return null;
    }
}

const getUserService = async () => {
    try {
        let result = await User.find({}).select("-password");
        return result;

    } catch (error) {
        console.log(error);
        return null;
    }
}


module.exports = {
    createUserService, loginService, getUserService,
}
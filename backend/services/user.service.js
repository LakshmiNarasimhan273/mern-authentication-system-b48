const userModel = require("../models/user.model");

// register function
const registerUser = async (data) => {
    return await userModel.create(data);
}

// login function
const findUser = async (email) => {
    return await userModel.findOne({email});
}

module.exports = {registerUser, findUser};
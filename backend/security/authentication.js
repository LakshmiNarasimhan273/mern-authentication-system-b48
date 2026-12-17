const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { registerUser, findUser } = require("../services/user.service");

// REGISTER
const register = async (req, res) => {
    try{
        const {name, email, password} = req.body;

        const existingUser = await findUser(email);

        if(existingUser){
            return res.status(400).json({message: "Email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await registerUser({name, email, password: hashedPassword});

        res.status(201).json({message: "Registration Successful"});

    }catch(err){
        res.status(500).json({message: err});
    }
}
// LOGIN
const login = async (req, res) => {
    try{
        const {email, password} = req.body;

        const user = await findUser(email);

        if(!user){
            return res.status(401).json({message: "Invalid email or password"});
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if(!passwordMatch){
            return res.status(401).json({message: "Invalid email or password"});
        }

        // login token generation
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET_KEY,
            {expiresIn: "1h"}
        );

        res.status(200).json({message: "Login successful", token});

    }catch(err){
        res.status(500).json({message: err});
    }
}

module.exports = {register, login};
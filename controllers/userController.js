const users = require('../models/userModel')

const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    console.log('Inside Register User');
    console.log(req.body); //{ username: 'kiran', email: 'kiran@gmail.com', password: '123' }
    const { username, email, password } = req.body; // destructuring
    try {
        // check if user is already existing with same eamil
        const existingUser = await users.findOne({ email })
        // if user existing send error msge
        if (existingUser) {
            res.status(401).json({ message: "User already exists with this email" })
        }
        else {
            // else create new user
            const newUser = new users({ username, email, password });
            await newUser.save(); // save to database
            res.status(201).json(newUser)
        }
    }
    catch (err) {
        res.status(500).json({ message: "error Registering user", error: err.message })
    }
}

exports.loginUser = async (req, res) => {
    console.log('Inside Login User');
    const { email, password } = req.body;

    try {
        const existingUser = await users.findOne({ email });
        if (existingUser) {
            if (existingUser.password === password) {
                // token generation
                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role },
                     process.env.jwtKey)
                res.status(200).json({ message: "login successful", user: existingUser, token })
            }
            else {
                res.status(401).json({ message: "Incorrect password" });
            }
        }
        else {
            res.status(401).json({ message: "User not found with this email" });
        }
    }
    catch (err) {
        res.status(500).json({ message: "error login user", error: err.message });
    }
}

exports.googleAuth = async (req, res) => {
    console.log('Inside Google login user');
    const { email, password, username, profile } = req.body
    try {
        const existingUser = await users.findOne({ email });
        if (existingUser) {
            // token generation
            const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtKey)
            res.status(200).json({ message: "login successful", user: existingUser, token })
        }
        else {
            // else create new user
            const newUser = new users({ email, password, username, profile });
            await newUser.save(); // save to database
            // token generation
            const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.jwtKey)
            res.status(201).json({ message: "login successful", user: newUser, token })
        }
    }
    catch (err) {
        res.status(500).json({ message: "error login user", error: err.message });
    }
}

// get all users - adminside
exports.getAllUsersByAdmin = async (req, res) => {
    try {
        const adminUsers = await users.find({ "role": "BookStoreUser" })
        res.status(200).json(adminUsers)

    }
    catch (err) {
        res.status(500).json("Error" + err)

    }
}

exports.updateAdmin = async (req, res) => {
    console.log(req.body);
    // res.json('Request recieved')
    const { username, password, profile } = req.body
    const email = req.payload
    const role = req.role
    const uploadProfile = req.file ? req.file.filename : profile
    try {
        const adminData = await users.findOneAndUpdate(
        {email}, { username, email, password, profile: uploadProfile, role })
        await adminData.save()
        res.status(200).json({ message: "Admin Details Updated...", adminData })
    }
    catch (err) {
        res.status(500).json("Error" + err)
    }

}


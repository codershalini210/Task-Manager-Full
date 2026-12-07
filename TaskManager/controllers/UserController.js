const Usermodel = require('../models/Usermodel');
const UserMainModel = require('../models/Usermodel').userMain;
const transporter = require('./sendemail');
module.exports.registerUser = async (req, res) => {
    try {
        const username  = req.body.username;
        const file = req.file;
        let imgname = file.filename;
        let imgurl = file.path;
        console.log(req.body)
        const user = new Usermodel({ username, imgname, imgurl });
        await user.save();
        res.status(201).json({ message: 'User registered successfully', user });
    }
    catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
}
module.exports.getAllUsers = async (req, res) => {
    try {
        const users = await Usermodel.find();
        return users;
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }
}

module.exports.registerUserWithEmail = async (req, res) => {
    try {
        const { username, email,password,contact } = req.body;
        const otp = Math.floor(1000 + Math.random() * 9000); 
        const user = new UserMainModel();
        user.username = username;
        user.email = email;
        user.password = password;
        user.contact = contact;
        user.otp = otp;
        user.status = false;
        await user.save();
// 2. Email details
const mailOptions = {
    from: "selfcare********@gmail.com",
    to:user.email,
    subject: "Email Verification from self care",
    text: "Hello! This email is for verification of your account. Your OTP is: " + otp,
  
};

// 3. Send email
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log("Error:", error);
    } else {
        console.log("Email sent:", info.response);
    }
});


        res.status(201).json({ message: 'User registered successfully,mPlease check your email', username, email, password, contact, otp });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
}
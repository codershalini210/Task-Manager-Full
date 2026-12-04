const Usermodel = require('../models/Usermodel');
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
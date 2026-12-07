const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    username: String,    
    imgname :String,
    imgurl: String,
});
const MainuserSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    contact: String,
    otp: Number,
    status:Boolean
});
module.exports = mongoose.model('User', userSchema);
module.exports.userMain = mongoose.model('UserMain', MainuserSchema);
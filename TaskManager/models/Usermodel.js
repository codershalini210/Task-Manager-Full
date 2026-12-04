const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    username: String,    
    imgname :String,
    imgurl: String,
});

module.exports = mongoose.model('User', userSchema);

const nodemailer = require("nodemailer");

// 1. Create transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "XXXXXXXXXXfficil@gmail.com",
        pass: "XXXX XXXX XXXX XXXX"
    }
});

module.exports = transporter;

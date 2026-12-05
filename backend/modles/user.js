
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must contain 3 characters"]
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        match: [/^[6-9][0-9]{9}$/, "Enter a valid 10-digit phone number"]
    },
    address: {
        type: String,
        required: true,
        minlength: [5, "Address must contain 5 characters"]
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must contain 8 characters"]
    },
    role: {
        type: String,
        default: "customer"
    }
});

module.exports = mongoose.model("User", userSchema);

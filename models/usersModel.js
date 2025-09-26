const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const usersSchema = new mongoose.Schema({
    _id:  {
        type: String,
        default: uuidv4
    },
    username: {
        type: String,
        required: [true, "Username is required"],
        minlength: [3, "Username must be at least 3 characters"],
        maxlength: [20, "Username must not exceed 20 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Please use a valid email address'] 
    },
    age: {
        type: Number,
        required: [true, "Age is required"],
        min: [18, 'Age must be at least 18'],
        max: [60, 'Age must not exceed 60']
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
});


const User = mongoose.model('users', usersSchema);

module.exports = User;
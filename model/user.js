const mongoose = require('mongoose');


const userAuth = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'name is required'],
        trim: true   
    },
    email: {
        type: String,
        required: [true, 'email is required'],
        trim: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required:[true, 'password is required'],
        minlength: 6
    }
}, {timestamps: true})

const User = new mongoose.model('User', userAuth)

module.exports = User;
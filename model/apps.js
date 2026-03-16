const mongoose = require('mongoose')

const appSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
        trim: true
    },
    content: {
        type: String,
        require: [true, 'type of application is required'],
        trim: true,
        lowercase: true
    }
}, {timestamps: true})

const App = mongoose.model('App', appSchema)
    
module.exports = App
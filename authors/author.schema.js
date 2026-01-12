const mongoose = require('mongoose')

const AuthorSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    dateOfBirth: {
        type: Date,
        required: false
    },
    avatar: {
        type: String,
        required: false
    }
}, { timestamps: true, strict: true })

module.exports = mongoose.model('author', AuthorSchema, 'authors')

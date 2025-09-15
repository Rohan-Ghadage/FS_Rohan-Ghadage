const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    location: {
        type: [Number], // [longitude, latitude]
        required: true
    },
    destination: {
        type: [Number], // [longitude, latitude]
        required: true
    }
});

module.exports = mongoose.model('User', userSchema);
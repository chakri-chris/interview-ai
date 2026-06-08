const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, "Token is required"]
    }
}, {
    timestamps: true
})

const BlackListToken = mongoose.model('BlackListToken', tokenSchema);
module.exports = BlackListToken;
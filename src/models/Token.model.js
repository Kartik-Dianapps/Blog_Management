const mongoose = require("mongoose");
const tokenSchema = new mongoose.Schema({
    token: {
        type: String,
    },
    tokenExpiry: {
        type: Date
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, { timestamps: true })

const Session = mongoose.model("Session", tokenSchema);
module.exports = Session;
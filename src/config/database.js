const mongoose = require("mongoose");
const config = require("./config");

async function connection() {
    try {
        await mongoose.connect(config.database.uri);
        console.log("Connection Successful...");
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = connection
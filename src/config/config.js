const dotenv = require("dotenv").config();

const config = {
    app: {
        env: process.env.NODE_ENV || "development",
        port: process.env.PORT || 5000
    },
    database: {
        uri: process.env.MONGO_URI,
    },
    auth: {
        jwtSecret: process.env.SECRET_KEY,
        jwtExpiry: "24h",
        bcryptSalt: parseInt(process.env.SALT_ROUNDS) || 10,
    },
    cloudinary: {
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.API_KEY,
        api_secret: process.env.API_SECRET,
    }
}

module.exports = config
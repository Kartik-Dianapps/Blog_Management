const jwt = require("jsonwebtoken");
const config = require("../config/config");
const Session = require("../models/Token.model");

const verifyToken = async (req, res, next) => {
    try {
        let token = req.headers.authorization;

        if (!token || !token.startsWith("Bearer ")) {
            return res.status(400).json({ message: 'Token is missing...' })
        }
        token = token.substring(token.indexOf(" ") + 1);

        if (!token) {
            return res.status(400).json({ message: 'Token is missing...' })
        }

        const isLoggedIn = await Session.findOne({ token: token })

        if (!isLoggedIn) {
            return res.status(400).json({ message: "User is already logged out with this token" })
        }

        const decoded = jwt.verify(token, config.auth.jwtSecret);

        req.user = decoded;
        next();

    } catch (error) {
        console.log(error.message);
    }
}

module.exports = verifyToken;
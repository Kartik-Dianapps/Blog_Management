const dotenv = require("dotenv").config()
const express = require("express");
const connection = require("./src/config/database");
const config = require("./src/config/config");
const authRouter = require("./src/routes/authRoutes");
const errorHandler = require("./src/middleware/errorHandler");
const app = express();

connection();

const port = config.app.port;

app.use(express.json())

app.use('/api/v1/auth', authRouter);

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})
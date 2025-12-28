const express = require("express");
const router = express.Router();
const { register, login, logout, me, updateProfile } = require("../controllers/authController");
const verifyToken = require("../middleware/auth");
const upload = require("../middleware/upload")
const { validate, registerSchema, loginSchema, updateProfileSchema } = require("../middleware/validation");

router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.post('/logout', verifyToken, logout)
router.get('/me', verifyToken, me)
router.patch('/profile', upload.single("avatar"), validate(updateProfileSchema), verifyToken, updateProfile)
module.exports = router;
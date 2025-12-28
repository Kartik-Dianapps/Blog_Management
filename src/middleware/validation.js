const joi = require("joi");

const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        return res.status(400).json({
            message: "Validation failed due to incorrect data passed in body...",
            errors: error.details.map(err => err.message),
        })
    }
    next();
}

const registerSchema = joi.object({
    username: joi.string().min(3).required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).required(),
    fullName: joi.string().required(),
    bio: joi.string().optional(),
    role: joi.string().optional(),
});

const loginSchema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().required(),
});

const updateProfileSchema = joi.object({
    username: joi.string().min(3).optional(),
    email: joi.string().email().optional(),
    fullName: joi.string().optional(),
    bio: joi.string().optional(),
    avatar: joi.string().optional(),
});

// Post Validations

const createPost = joi.object({
    title: joi.string().min(8).trim().required(),
    content: joi.string().min(8).trim().required(),
    category: joi.string().min(8).trim().required(),
})

const updatePost = joi.object({
    title: joi.string().min(8).trim().optional(),
    content: joi.string().min(8).trim().optional(),
    category: joi.string().min(8).trim().optional(),
    status: joi.string().optional(),
})

module.exports = {
    validate,
    registerSchema,
    loginSchema,
    updateProfileSchema
}
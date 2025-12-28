const mongoose = require("mongoose");
const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    slug: {
        type: String
    },
    content: {
        type: String,
        required: true
    },
    excerpt: {
        type: String
    },
    author: {
        type: mongoose.Schema.Types.ObjectId
    },
    status: {
        type: String,
        enum: ["draft", "published", "archived"]
    },
    tags: {
        type: [String]
    },
    category: {
        type: String
    },
    featuredImage: {
        type: String
    },
    viewCount: {
        type: Number,
        default: 0
    },
    likes: {
        type: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }],
        default: []
    },
    publishedAt: {
        type: Date
    }
}, { timestamps: true })

const Post = mongoose.model("Post", postSchema)
module.exports = Post;
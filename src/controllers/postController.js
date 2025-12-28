const slugGenerator = require("../utils/slugify.js")
const Post = require("../models/Post.model.js")

const extractTagsFromTitleAndContent = (text) => {
    text = text.toLowerCase();
    const arr = text.replace(/[^a-zA-Z0-9]+/g, " ").split(/\s+/); // split by 1+ spaces
    const stopWords = ["the", "and", "is", "a", "in", "of"];
    const filtered = arr.filter(tag => tag && !stopWords.includes(tag)); // remove stop words & empty strings
    const set = new Set(filtered);  // remove duplicates
    return [...set];             // return as array
};

const createPost = async (req, res) => {
    try {
        const { title, content, category } = req.body;
        const slug = slugGenerator(title);
        const excerpt = content.substring(0, 9);
        const authorId = req.user.userId;
        const status = "draft";
        const text = title + " " + content
        const tags = extractTagsFromTitleAndContent(text);

        let featuredImage;
        if (req.file) {
            const cloudImg = await cloudinary.uploader.upload(req.file.path, {
                folder: "uploads",
            });
            console.log(cloudImg);

            featuredImage = cloudImg.secure_url;

            fs.unlinkSync(req.file.path);
        }

        const post = await Post.create({
            title, slug, excerpt, content, category, author: authorId, status, tags, featuredImage: featuredImage ? featuredImage : null
        })
        return res.status(201).json({ message: "Post Created Successfully...", data: post })

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Error while creating the post..." })
    }
}

const getAllPublishedPosts = async (req, res) => {
    try {
        const pageNo = parseInt(req.query.pageNo) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (pageNo - 1) * limit;

        const posts = await Post.find({ status: "published" })
            .skip(skip)
            .limit(limit);

        const totalPosts = await Post.countDocuments({ status: "published" });
        const totalPages = Math.ceil(totalPosts / limit);

        return res.status(200).json({
            message: "Fetched all posts successfully...",
            data: posts,
            pagination: {
                pageNo,
                limit,
                totalPages,
                totalPosts
            }
        });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Error while fetching the posts..." });
    }
};

const getPostById = async (req, res) => {
    try {
        const postId = req.params.id;
        const postById = await Post.findById(postId);
        if (!postById) {
            return res.status(400).json({ message: "Please provide correct post id..." })
        }
        return res.status(200).json({ message: "Fetched post successfully...", data: postById })
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Error while fetching the post..." })
    }
}

const updatePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const postById = await Post.findById(postId);
        if (!postById) {
            return res.status(400).json({ message: "Please provide correct post id..." })
        }
        const { title, content, category, status } = req.body;

        if (postById.status === "draft" && status === "published" || status === "archived") {
            return res.status(400).json({ message: "Cannot move a draft post to published state..." })
        }
        if (postById.status === "published" && status === "draft") {
            return res.status(400).json({ message: "Cannot move a published post to draft state..." })
        }
        if (postById.status === "archived" && status === "draft") {
            return res.status(400).json({ message: "Cannot move a archived post to draft state..." })
        }

        const slug = slugGenerator(title);
        const excerpt = content.substring(0, 9);
        const text = title + " " + content
        const tags = extractTagsFromTitleAndContent(text);

    } catch (error) {

    }
}
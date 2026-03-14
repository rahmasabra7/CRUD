const Post = require("../models/Post");
// Create Post
exports.createPost = async (req, res) => {
 const post = await Post.create({
 title: req.body.title,
 content: req.body.content,
 author: req.user.id
 });
 res.status(201).json(post);
};
// Get All Posts (سطّ مب(
exports.getPosts = async (req, res) => {
 const posts = await Post.find();
 res.json(posts);
};
// Get Single Post
exports.getPost = async (req, res) => {
 const post = await Post.findById(req.params.id);
 if (!post) return res.status(404).json({ message: "Post notfound" });
 res.json(post);
};
// Update Post
exports.updatePost = async (req, res) => {
 const post = await Post.findById(req.params.id);
 if (!post) return res.status(404).json({ message: "Post notfound" });
 if (post.author.toString() !== req.user.id) return
res.status(403).json({ message: "Not allowed" });
 post.title = req.body.title || post.title;
 post.content = req.body.content || post.content;
 await post.save();
 res.json(post);
};
// Delete Post
exports.deletePost = async (req, res) => {
 const post = await Post.findById(req.params.id);
 if (!post) return res.status(404).json({ message: "Post notfound" });
 if (post.author.toString() !== req.user.id) return
res.status(403).json({ message: "Not allowed" });
 await post.deleteOne();
 res.json({ message: "Deleted successfully" });
};

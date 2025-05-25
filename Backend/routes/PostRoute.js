import express from 'express';
import multer from 'multer';
import { storage } from '../cloudinary/index.js';
import Post from '../models/Post.js';
import { isValidObjectId } from 'mongoose';

const upload = multer({ storage });
const router = express.Router();

// Create a post with image upload
router.post('/create', upload.single('image'), async (req, res) => {
  try {
    const { title, description } = req.body;

    const newPost = new Post({
      title,
      description,
      image: {
        url: req.file.path,
        filename: req.file.filename,
      }
    });

    await newPost.save();
    res.status(201).json({ message: 'Post created', post: newPost });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create post' });
  }
});

//display posts
router.get("/display", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json({ posts });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/delete/:id", async (req, res) => {
 try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
    return res.status(400).send({ message: "Invalid ID" });
   }
    const deletedPost = await Post.findByIdAndDelete(id);
    
    if (!deletedPost) {
      return res.status(404).send({ message: "Post not found" });
    }

    return res.status(200).send({
      success: true,
      message: "Delete Post Successfully",
      deletedPost
    });
  } catch (error) {
    return res.status(500).send({ message: "Server Error", error });
  }
});
export default router;

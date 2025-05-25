import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: {
    url: { type: String, required: true },
    filename: { type: String, required: true },
  },
  description: { type: String, required: true, maxlength: 100 },
}, { timestamps: true });

const Post = mongoose.model("Post", PostSchema);
export default Post;

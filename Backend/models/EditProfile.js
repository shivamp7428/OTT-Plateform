import mongoose from 'mongoose';

const EditSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    profilename: {
      type: String,
      trim: true,
    },
    bio: {
      type: String,
      maxlength: 150,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("EditProfile", EditSchema);

import mongoose from 'mongoose';

const LikeSchema = new mongoose.Schema({
  postId: {
    type: String,
    required: true,
  },
  likes: {
    type: Number,
    default: 0,
  },
});

export default mongoose.models.Like || mongoose.model('Like', LikeSchema);

import mongoose from 'mongoose';

const LikeRecordSchema = new mongoose.Schema({
  postId: {
    type: String,
    required: true,
  },
  userIp: {
    type: String,
    required: true,
  },
});

export default mongoose.models.LikeRecord || mongoose.model('LikeRecord', LikeRecordSchema);

import dbConnect from "../../../Lib/db";
import LikeRecord from "../../../models/LikeRecord";
import requestIp from "request-ip";
import bcrypt from "bcryptjs";

export default async (req, res) => {
  const { pid } = req.query;

  await dbConnect();

  let hasUserLiked = false;
  const clientIp = requestIp.getClientIp(req);

  const likeRecords = await LikeRecord.find({ postId: pid });

  for (const record of likeRecords) {
    if (bcrypt.compareSync(clientIp, record.userIp)) {
      hasUserLiked = true;
      break;
    }
  }

  res.status(200).json({ hasUserLiked: hasUserLiked, totalLikes: likeRecords.length });
};


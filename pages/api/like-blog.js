import dbConnect from "../../Lib/db";
import LikeRecord from "../../models/LikeRecord";
import requestIp from "request-ip";
import bcrypt from "bcryptjs";

export default async (req, res) => {
  if (req.method == "POST") {
    const clientIp = requestIp.getClientIp(req);
    const pid = req.body.id;

    await dbConnect();

    const likeRecords = await LikeRecord.find({ postId: pid });

    let isFound = false;
    let docId;

    for (const record of likeRecords) {
      if (bcrypt.compareSync(clientIp, record.userIp)) {
        isFound = true;
        docId = record._id;
        break;
      }
    }

    if (!isFound) {
      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(clientIp, salt);
      await LikeRecord.create({ postId: pid, userIp: hash });
    } else {
      await LikeRecord.findByIdAndDelete(docId);
    }
    res.status(200).json({ message: "Successful" });
  } else {
    res.status(405).json({ message: "Invalid Request" });
  }
};


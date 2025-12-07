import dbConnect from "../../../Lib/db";
import Comment from "../../../models/Comment";

export default async (req, res) => {
  const { pid } = req.query;

  await dbConnect();

  if (req.method === "GET") {
    const comments = await Comment.find({ postId: pid }).sort({ date: "desc" });
    res.status(200).json({ comments: comments });
  } else if (req.method === "POST") {
    const { comment, userName, userImage, userId } = req.body;
    const newComment = await Comment.create({
      postId: pid,
      comment,
      userName,
      userImage,
      userId,
    });
    res.status(201).json({ comment: newComment });
  } else {
    res.status(405).json({ message: "Invalid Request" });
  }
};


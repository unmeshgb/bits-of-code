import dbConnect from "../../../Lib/db";
import User from "../../../models/User";
import { verifyToken } from "../../../Lib/jwt";
import { parse } from "cookie";

export default async (req, res) => {
  if (req.method === "GET") {
    try {
      const cookies = parse(req.headers.cookie || "");
      const token = cookies.token;

      if (!token) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const decoded = verifyToken(token);

      if (!decoded) {
        return res.status(401).json({ message: "Invalid token" });
      }

      await dbConnect();
      const user = await User.findById(decoded.userId);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json({
        user: {
          uid: user._id.toString(),
          name: user.name,
          email: user.email,
          photo: user.photo,
        },
      });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
};

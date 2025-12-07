import dbConnect from "../../../Lib/db";
import User from "../../../models/User";
import { generateToken } from "../../../Lib/jwt";
import { serialize } from "cookie";

export default async (req, res) => {
  if (req.method === "POST") {
    await dbConnect();

    const { name, email, photo } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    try {
      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(400).json({ message: "User already exists. Please sign in." });
      }

      const user = await User.create({
        name,
        email,
        photo: photo || 'https://via.placeholder.com/150',
      });

      const token = generateToken(user._id.toString());

      res.setHeader(
        "Set-Cookie",
        serialize("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 60 * 60 * 24 * 365,
          path: "/",
        })
      );

      res.status(200).json({
        user: {
          uid: user._id.toString(),
          name: user.name,
          email: user.email,
          photo: user.photo,
        },
      });
    } catch (error) {
      res.status(500).json({ message: "Server error: " + error.message });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
};

import { nanoid } from "nanoid";
import express from "express";
const router = express.Router();
import bcrypt from "bcrypt";
import User from "../models/User.js";
import URL from "../models/Url.js";

router.post("/register", async (req, res) => {
  const userName = req.body.userName;
  const passWord = req.body.passWord;

  if (
    !userName ||
    userName === undefined ||
    userName === null ||
    userName === ""
  ) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid username.",
    });
  }

  const isUser = await User.findOne({ userName });

  if (isUser) {
    return res.status(400).json({
      success: false,
      message: "This username is already registered.",
    });
  }

  if (
    !passWord ||
    passWord === undefined ||
    passWord === null ||
    passWord === ""
  ) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid passWord",
    });
  }

  const hashedPassWord = await bcrypt.hash(passWord, 10);

  const newUser = await User.create({ userName, passWord: hashedPassWord });

  return res.status(201).json({
    success: true,
    message: "User registered successfully.",
    user: newUser,
  });
});

router.post("/URL", async (req, res) => {
  const longUrl = req.body.longUrl;
  const shortId = nanoid(6);

  const entry = await URL.create({
    longUrl,
    shortId,
  });

  return res.status(201).json({
    success: true,
    data: entry,
    // longUrl,
    // message: `Here is your Short URL: https://localhost8080/${shortId}`,
  });
});

router.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        "visitHistory.data": { timestamp: Date.now() },
      },
      $inc: {
        "visitHistory.visitCount": 1,
      },
    },
  );
});

export default router;

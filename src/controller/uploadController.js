import cloudinary from "../config/cloudnary.js";
import User from "../model/userModel.js";
import fs from "fs/promises";

const singleImgController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const file = req.file;
    if (!email || !password) {
      return res.status(400).json({
        status: "False",
        message: "Email and Password Is Required!",
      });
    }
    if (!file) {
      return res.status(400).json({
        status: "False",
        message: "File Is Required!",
      });
    }
    const cloudResponse = await cloudinary.uploader.upload(file.path, {
      folder: "users",
    });
    const user = new User({
      email: email,
      password: password,
      profilePic: cloudResponse.secure_url,
    });
    await user.save();
    fs.unlink(file.path);
    res.status(200).json({
      status: "True",
      message: "File uploaded Successfully!",
    });
  } catch (error) {
    res.status(500).json({
      status: "False",
      message: error.message,
    });
  }
};

const multipleImgController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const files = req.files;
    if (!email || !password) {
      return res.status(400).json({
        status: "False",
        message: "Email and Password Is Required!",
      });
    }
    if (!files) {
      return res.status(400).json({
        status: "False",
        message: "File Is Required!",
      });
    }
    const cloudResponses = await Promise.all(
      files.map((file) => {
        return cloudinary.uploader.upload(file.path, {
          folder: "MultiplrUsers",
        });
      }),
    );
    const imageUrls = cloudResponses.map((response) => response.secure_url);
    const user = new User({
      email: email,
      password: password,
      miltipleProfilePic: imageUrls,
    });
    await user.save();
    const fileDelete = await Promise.all(
        files.map((file) => fs.unlink(file.path)) 
    )   
    res.status(200).json({
      status: "True",
      message: "Multiple File uploaded Successfully!",
      user: imageUrls,
    });
  } catch (error) {
    res.status(500).json({
      status: "False",
      message: error.message,
    });
  }
};

export { singleImgController, multipleImgController };

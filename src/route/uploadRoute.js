import express from "express"
import { multipleImgController, singleImgController } from "../controller/uploadController.js";
import upload from "../multer/imgUpload.js";

const singleUpload = express.Router();

singleUpload.post("/single" , upload.single("photo") , singleImgController)
singleUpload.post("/multiple" , upload.array("multiplePhoto" , 2) , multipleImgController)

export {singleUpload}
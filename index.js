import express from "express";
import  multer from "multer";

const app = express();
app.use(express.json())

const storage = multer.diskStorage({
    destination : (req , file , cb) => {
        cb(null , "uploads/")
    },
    filename : (req , file , cb) => {
        cb(null , `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({
    // dest : "uploads/",
    storage : storage ,
    limits : {
        fileSize : 1024 * 1024 * 1
    }
})

app.get("/" , (req , res) => {
    res.send("Hello World!")
})

app.post("/upload" , upload.single("photo") , (req , res) => {
console.log(req.file)
if(req.file.mimetype != "image/jpeg"){
    return res.status(400).json({
        status : "false",
        message : "JPEG Expected!"
    })
}
return res.status(200).json({
    status : "True",
    message : "File Uploaded Successfully!"
})
})

app.post("/upload/multiple" , upload.array("photos" , 2) , (req , res) => {
console.log(req.files)
return res.status(200).json({
    status : "True",
    message : "File Uploaded Successfully!"
})
})

app.listen(5500 , () => {
    console.log("Server Is Listening On Port 5500")
})

import express from "express";
import dotenv from "dotenv"
import dns from "dns"
import connectDB from "./config/connectDB.js";
import { singleUpload } from "./route/uploadRoute.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config()
const app = express();
app.use(express.json())


app.get("/" , (req , res) => {
    res.send("Hello World!")
})

app.use("/api/upload" , singleUpload)

app.listen(process.env.PORT , () => {
    console.log(`Server Is Listening On Port ${process.env.PORT}` )
    connectDB()
})

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true
    },
    password : {
        type : Number,
        required : true
    },
    profilePic : {
        type : String,
    },
    miltipleProfilePic : [
        {type : String}
    ]
})

const User = mongoose.model( "Pictures" , userSchema)
export default User

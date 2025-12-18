import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phNumber:{
        type:Number,
        required:true
    },
    password:{
        type:String,
        required:true
    },

    courses:[{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    }]
    
})

const User = mongoose.model("User",userSchema);
export default User;
import mongoose from "mongoose";

const examSchima = mongoose.Schema({
    userId: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    courseId:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'Course',
    },
    fullname:{
        type:String,
        required:true
    },
    courseName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    dob:{
        type:Date,
        required:true
    },
    address:{
        type:String,
    },
    rollNo:{
        type:String,
        require:true
    }
})

const Exam = mongoose.model("Exam",examSchima);

export default Exam;
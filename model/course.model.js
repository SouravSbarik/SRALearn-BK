import mongoose from "mongoose";

const courseSchema = mongoose.Schema({
    id:{
        type: Number
    },
    name:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    catagory:{
        type: String,
        required: true
    },
    image:{
        type:String
    },
    description:{
        type: String,
        required: true
    },
    rating:{
        type: Number,
        required: true
    },
    videos:[
        {
            no:{
                type: Number,
                
            },
            des:{
                type: String,
                
            },
            video:{
                type: String,
               
            }
        }
    ]
})

const Course = mongoose.model("Course", courseSchema)

export default Course;
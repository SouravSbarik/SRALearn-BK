import mongoose from "mongoose";

const questionScheema = mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    courseName: {
        type: String,
        required: true
    },
    questions: {
        que: {
            type: String
        },
        option: {
            type: Array
        }
    }
})

const Question = mongoose.model("Question", questionScheema);
export default Question;
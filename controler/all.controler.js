import Course from "../model/course.model.js";
import User from "../model/user.model.js";
import Exam from '../model/exam.model.js'
import Payment from '../model/payment.model.js'
import Question from "../model/question.model.js";


export const allData = async (req, res) => {
    try {
        const user = await User.find();
        const course = await Course.find();
        const payment = await Payment.find();
        const exam = await Exam.find();

        const data = {
            user: user.length,
            course: course.length,
            payment: payment.length,
            exam: exam.length
        }

        res.status(200).json(data);


    } catch (error) {
        console.log(error)
    }
}

export const getQuestion = async (req, res) => {
    try {
        const data = req.query;
        const question = await Question.findOne({courseName: data.course});
        
        res.status(200).json(question.questions);
    }
    catch (error) {
        console.log(error);
    }
}
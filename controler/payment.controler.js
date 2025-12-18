import Payment from "../model/payment.model.js";
import Course from "../model/course.model.js";
import User from "../model/user.model.js";

export const getWay = async (req, res) => {
    try {
        const cardDetails = req.body;
        const courseId = cardDetails.courseId;
        const userId = cardDetails.userId;

        const course = await Course.findOne({ _id: courseId });
        const user = await User.findOne({ _id: userId });

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (course.price === cardDetails.price) {
            const createPay = new Payment({
                userId:user._id,
                userName:user.username,
                courseId:course._id,
                courseName:course.name,
                price: cardDetails.price,
                cardName:cardDetails.cardName,
                cardNumber:cardDetails.cardNumber,
                expiration:cardDetails.expiration,
                cvv:cardDetails.cvv,
            })
            await createPay.save();
            
            user.courses.push(course._id);
            await user.save(); 

            res.status(200).json({ message: "Payment Success" });
        } else {
            res.status(201).json({ message: "Payment Failed" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};


export const getPaymentDitiels = async (req, res) => {
    try {
        const payment = await Payment.find();

        res.status(200).json(payment);
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

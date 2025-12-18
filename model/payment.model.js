import mongoose from "mongoose";


const paymentSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
    },
    userName:{
        type:String
    },
    courseId:{
        type: mongoose.Schema.Types.ObjectId
    },
    courseName:{
        type:String
    },
    price:{
        type:Number,
        require:true
    },
    cardName: {
        type: String,
        required: true
    },
    cardNumber: {
        type: String,
        required: true,
    },
    expiration:{
        type:String,
        required:true
    },
    cvv:{
        type:String,
        required:true
    }
    
})

const Payment = mongoose.model("Payment",paymentSchema);
export default Payment;
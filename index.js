import express from "express"
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from 'cors'

import userRoute from "./router/user.router.js"
import courseRoute from "./router/course.router.js"
import payRoute from "./router/paymentGetway.router.js"
import exam from './router/exam.router.js'
import allData from './router/all.router.js'

const app = express(); 

app.use(cors())
app.use(express.json());
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));

dotenv.config();

const PORT = process.env.PORT || 3000;
const DB_URL = process.env.MongoDBURL;

try {
    mongoose.connect(DB_URL,{
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
    console.log("Connected to MongoDB");
} catch (error) {
    console.log("Database is not cunnect",error);
};

app.use("/users", userRoute);
app.use("/course", courseRoute);
app.use("/pay",payRoute);
app.use("/exam",exam);
app.use("/allData",allData);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
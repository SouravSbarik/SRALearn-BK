
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import Exam from "../model/exam.model.js";

dotenv.config();

export const getCandi = async (req, res) => {
    try {
        const candiData = req.body;
        const exam = await Exam.findOne({ rollNo: candiData.candiRoll });
        if (!exam) {
            return res.status(201).json({ message: "Candidate dose not exite" });
        }

        const isMatch = await exam.dob.toISOString().split('T')[0] == candiData.candiDob;
        if (!isMatch) {
            return res.status(201).json({ message: "Candidate given wront Date of Birth" });
        }

        else {
            return res.status(200).json({ message: "Exam login succesfuly" ,
                candi:{
                    name:exam.fullname,
                    rollNo:exam.rollNo,
                    courseName:exam.courseName
                }
            })
        }

    } catch (error) {
        console.log(error)
    }
};

export const setCandi = async (req, res) => {
    try {
        const candiData = req.body;

        const year = new Date().getFullYear();
        const randomNumber = Math.floor(1000 + Math.random() * 9000);
        const rollNumber = `${year}-${randomNumber}`;

        const createCandi = new Exam({
            userId: candiData.userId,
            courseId: candiData.courseId,
            fullname: candiData.fullname,
            courseName:candiData.courseName,
            email: candiData.email,
            dob: candiData.dob,
            address: candiData.address,
            rollNo:rollNumber
        })
        
        await createCandi.save();

        try {
            let transporter = nodemailer.createTransport({
                service: "gmail",
                secure: true, // Set to true if using port 465
                port: 465, // 465 for SSL, 587 for TLS
                auth: {
                    user: process.env.mailId, 
                    pass: process.env.mailPass 
                }
            });
    
            let info = await transporter.sendMail({
                from: "nobi39258@gmail.com", // sender address
                to: createCandi.email, // list of receivers
                subject: "SRA Learn",
                text:`Hii,
this is SRA Learn Exam Team.
Your Roll Number is ${createCandi.rollNo}`
            });
    
            res.status(200).json({message:`Roll Number has sended on ${createCandi.email}`});
    
        } catch (error) {
            console.error("Error sending email:", error);
            res.status(500).json({ message: "Failed to send email" });
        }
        

    } catch (error) {
        console.log(error);
    }
}



export const getExamData = async (req, res) => {
    try {
        const exam = await Exam.find();

        res.status(200).json(exam);
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};
import express from 'express';
import {getCourse,payCourses,deleteCourse,addCourse,getOne,updatedCourse} from '../controler/course.controler.js';
import upload from './multer.js';

const router = express.Router();

router.get('/',getCourse);
router.post('/payCourses',payCourses);
router.delete("/deleteCourse/:id",deleteCourse);
router.post("/addCourse",upload.single("image"),addCourse);
router.get("/getOneCourse/:id",getOne);
router.put("/updateCourse/:id",updatedCourse);

export default router;
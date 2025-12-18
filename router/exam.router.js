import express from 'express';
import { getCandi,setCandi,getExamData} from '../controler/exam.controler.js'

const router = express.Router();

router.post("/getCandi", getCandi);
router.post("/setCandi", setCandi);
router.get("/getExamData", getExamData);

export default router;
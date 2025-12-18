import express from 'express';
import {allData,getQuestion} from '../controler/all.controler.js'
const router = express.Router();

router.get('/',allData);
router.get('/question',getQuestion);

export default router;
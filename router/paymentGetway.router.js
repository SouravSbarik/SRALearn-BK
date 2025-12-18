import express from 'express'
import { getWay,getPaymentDitiels} from '../controler/payment.controler.js'



const router = express.Router();



router.post("/getWay", getWay);
router.get("/paymentDetiels", getPaymentDitiels);

export default router;
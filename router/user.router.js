import express from 'express';
import {signup,login,getUser,deleteUser,userUpdate,getOne} from '../controler/user.controler.js'

const router = express.Router();


router.post("/signup",signup);
router.post("/login",login);
router.get("/getuser",getUser);
router.get("/getone/:id",getOne);
router.put("/update/:id",userUpdate);
router.delete("/deleteUser/:id",deleteUser);

export default router;

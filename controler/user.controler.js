import User from "../model/user.model.js";

export const signup = async (req,res)=>{
    try {
        const {username,email,phNumber,password} =req.body;
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({message:"Email already exists"});
        }

        const createdUser = new User({
            username,
            email,
            phNumber,
            password
        })
        await createdUser.save();
        res.status(201).json({
            message:"User created successfully",
            user:{
                _id:createdUser._id,
                username:createdUser.username,
                email:createdUser.email,
                phone:createdUser.phNumber,
                password:createdUser.password
            }
        });

    } catch (error) {
        console.log("User controler problem ",error);
        res.status(500).json({message:"Internal server error"});
    }
};



export const login = async (req,res)=>{
    try {
        const{email,password}=req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Email dose not exeit"});
        }

        const isMatch = await password==user.password;
        if(!isMatch){
            return res.status(400).json({message:"A wrong password"});
        }

        else{
            res.status(201).json({
                message:"login successfully",
                user:{
                    _id:user._id,
                    username:user.username,
                    email:user.email,
                    phone:user.phNumber,
                    password:user.password
                }
            });
        }
    } catch (error) {
        console.log("login error : ",error);
        res.status(500).json({message:"Internal server error"});
    }
}


export const getUser = async(req,res)=>{
    try {
        const data = await User.find();
        res.json(data);
      } 
      catch (err) {
        console.error('Error retrieving data:', err);
        res.status(500).send('Internal Server Error');
      }
}

export const getOne = async(req,res)=>{
    try{
        const id = req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
            return res.status(404).json({message:"User not found"});
        }
        res.status(200).json(userExist);
    }
    catch(error){
        res.status(500).json({error:error});
    }
}

export const userUpdate = async (req, res) => {
    try {
      const id = req.params.id;
      const userExist = await User.findById(id);
  
      if (!userExist) {
        return res.status(404).json({ message: "User not found" });
      }
  
      const updateData = await User.findByIdAndUpdate(id, req.body, { new: true });

      res.status(200).json({ message: "Data updated successfully", data: updateData });
    } catch (err) {
      console.error('Error updating user:', err);
      res.status(500).json({ message: "Internal server error" });
    }
  };
  


export const deleteUser = async(req,res)=>{
    try{
        const id = req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
            return res.status(404).json({message:"User not found"});
        }

        await User.findByIdAndDelete(id);
        res.status(200).json({message:"User deleted successfully"});
    }catch(err){
        console.log(err)
        res.status(500).json({message:"deletr server error"});
    }
}

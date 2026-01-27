const User=require('../model/user_model');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

module.exports.login=async (req,res)=>{
    // res.send('User login');
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.status(400).json({message:'Invalid credentials'});
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:'Invalid credentials'});
    }
    const access_token=jwt.sign({
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    } ,process.env.ACCESS_TOKEN,{expiresIn:'1h'});
    res.status(200).json({
        message:'Login successful',
        access_token
    });


}
module.exports.register=async (req,res)=>{
    // res.send('User registration');
    const user=await User.findOne({email:req.body.email});
    if(user){
        return  res.status(400).json({message:'User already exists'});
    }
    const {username,email,password}=req.body;
    const salt=await bcrypt.genSalt(10);
    const hashed_password=await bcrypt.hash(password,salt);
    const new_user=await User.create({
        username,
        email,
        password:hashed_password
    });
    res.status(201).json({
        message:'User registered successfully',
        user:new_user
    });

}

module.exports.current=(req,res)=>{
    res.send('Get current user');
}
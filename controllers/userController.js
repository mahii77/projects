const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

exports.registerUser = async (req,res,next)=>{
try{

    const {name,email,password} = req.body;

    const userExists = await User.findOne({email});

    if(userExists){
        return res.status(400).json({
            success:false,
            message:"User already exists"
        });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt);

    const user = await User.create({
        name,
        email,
        password:hashedPassword
    });

    res.status(201).json({
        success:true,
        message:"User created successfully",
        data:{
            id:user._id,
            name:user.name,
            email:user.email
        }
    });

}catch(error){
    next(error);
}
};

exports.loginUser = async(req,res,next)=>{
try{

    const {email,password}=req.body;

    const user=await User.findOne({email});

    if(!user){
        return res.status(401).json({
            success:false,
            message:"Invalid credentials"
        });
    }

    const match=await bcrypt.compare(password,user.password);

    if(!match){
        return res.status(401).json({
            success:false,
            message:"Invalid credentials"
        });
    }

    res.status(200).json({
        success:true,
        message:"Login successful",
        token:generateToken(user._id)
    });

}catch(error){
    next(error);
}
};

exports.getUsers = async(req,res,next)=>{
try{

    const users = await User.find().select("-password");

    res.status(200).json({
        success:true,
        message:"Users fetched",
        data:users
    });

}catch(error){
    next(error);
}
};

exports.getUser = async(req,res,next)=>{
try{

    const user = await User.findById(req.params.id)
    .select("-password");

    if(!user){
        return res.status(404).json({
            success:false,
            message:"User not found"
        });
    }

    res.status(200).json({
        success:true,
        message:"User fetched",
        data:user
    });

}catch(error){
    next(error);
}
};

exports.updateUser = async(req,res,next)=>{
try{

    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    ).select("-password");

    res.status(200).json({
        success:true,
        message:"User updated",
        data:user
    });

}catch(error){
    next(error);
}
};

exports.deleteUser = async(req,res,next)=>{
try{

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
        success:true,
        message:"User deleted"
    });

}catch(error){
    next(error);
}
};
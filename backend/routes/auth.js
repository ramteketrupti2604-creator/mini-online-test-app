import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const router = express.Router();

router.post("/signup", async(req,res)=>{
  const {name,email,password} = req.body;
  const exists = await User.findOne({email});
  if(exists) return res.status(400).json({msg:"User exists"});
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({name,email,password:hashed});
  const token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET);
  res.json({token, user:{ _id:user._id, name:user.name, email:user.email, role:user.role }});
});

router.post("/login", async(req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});
  if(!user) return res.status(400).json({msg:"User not found"});
  const match = await bcrypt.compare(password, user.password);
  if(!match) return res.status(400).json({msg:"Wrong password"});
  const token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET);
  res.json({token, user:{ _id:user._id, name:user.name, email:user.email, role:user.role }});
});
export default router;
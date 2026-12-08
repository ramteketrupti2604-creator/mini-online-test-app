import express from "express";
import Question from "../models/Question.js";
import { protect, isAdmin } from "../middleware/auth.js";
const router = express.Router();

router.get("/questions", protect, isAdmin, async(req,res)=>{
  const qs = await Question.find();
  res.json(qs);
});
router.post("/questions", protect, isAdmin, async(req,res)=>{
  const q = await Question.create(req.body);
  res.json(q);
});
router.put("/questions/:id", protect, isAdmin, async(req,res)=>{
  const q = await Question.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(q);
});
router.delete("/questions/:id", protect, isAdmin, async(req,res)=>{
  await Question.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});
export default router;
import express from "express";
import Question from "../models/Question.js";
import { protect } from "../middleware/auth.js";
const router = express.Router();

router.get("/", protect, async(req,res)=>{
  const qs = await Question.find().limit(10);
  const safe = qs.map(q=> ({
    _id: q._id,
    questionText: q.questionText,
    options: q.options
  }));
  res.json(safe);
});
export default router;
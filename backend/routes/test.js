import express from "express";
import Question from "../models/Question.js";
import Attempt from "../models/Attempt.js";
import { protect } from "../middleware/auth.js";
const router = express.Router();

router.post("/submit", protect, async(req,res)=>{
  try {
    
    const lastAttempt = await Attempt.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
    if (lastAttempt && (Date.now() - new Date(lastAttempt.createdAt).getTime()) < 10000) {
      return res.json({ score: lastAttempt.score, total: lastAttempt.total, attemptId: lastAttempt._id, alreadySubmitted: true });
    }

    let { answers, category, questionIds } = req.body;
   
    let questions;
    if (questionIds && Array.isArray(questionIds) && questionIds.length > 0) {
      questions = await Question.find({ _id: { $in: questionIds } });
      
      const orderMap = {};
      questionIds.forEach((id, i) => { orderMap[String(id)] = i; });
      questions.sort((a, b) => orderMap[String(a._id)] - orderMap[String(b._id)]);
    } else if (category) {
      questions = await Question.find({ category }).limit(10);
    } else {
      questions = await Question.find().limit(10);
    }
    if (answers && !Array.isArray(answers) && typeof answers === 'object') {
      answers = questions.map(q => answers[q._id] ?? -1);
    }
    if (typeof answers === 'string') { try { answers = JSON.parse(answers); } catch(e){} }
    if (!Array.isArray(answers)) answers = [];

    let score = 0;
    let detailed = questions.map((q,i)=>{
      const ans = Number(answers[i]);
      const isCorrect = q.correctAnswer === ans;
      if(isCorrect) score++;
      return { questionText: q.questionText, options: q.options, yourAnswer: ans, correctAnswer: q.correctAnswer, isCorrect };
    });
    const attempt = await Attempt.create({
      userId: req.user.id, answers: answers.map(a => Number(a)), score, total: questions.length, category: category || '', questionIds: questions.map(q => q._id)
    });
    res.json({score, total: questions.length, detailed, attemptId: attempt._id});
  } catch(e) { console.log("Submit error:", e.message); res.status(500).json({msg: "Submit failed: " + e.message}); }
});

router.get("/history", protect, async(req,res)=>{
  const list = await Attempt.find({userId: req.user.id}).sort({createdAt:-1});
  res.json(list);
});

router.get("/my-attempts", protect, async(req,res)=>{
  const list = await Attempt.find({userId: req.user.id}).sort({createdAt:-1});
  res.json(list);
});

router.get("/questions", protect, async(req,res)=>{
  const filter = req.query.category ? { category: req.query.category } : {};
  const questions = await Question.find(filter).limit(10).select('_id questionText options');
  res.json(questions);
});

router.get("/result/:id", protect, async(req,res)=>{
  const attempt = await Attempt.findById(req.params.id);
  if(!attempt) return res.status(404).json({msg:"Attempt not found"});
  let questions;
  if (attempt.questionIds && attempt.questionIds.length > 0) {
    questions = await Question.find({ _id: { $in: attempt.questionIds } });
    const orderMap = {};
    attempt.questionIds.forEach((id, i) => { orderMap[String(id)] = i; });
    questions.sort((a, b) => orderMap[String(a._id)] - orderMap[String(b._id)]);
  } else if (attempt.category) {
    questions = await Question.find({ category: attempt.category }).limit(10);
  } else {
    questions = await Question.find().limit(10);
  }
  const detailed = questions.map((q,i)=>{
    const ans = attempt.answers[i];
    return { questionText: q.questionText, options: q.options, yourAnswer: ans, correctAnswer: q.correctAnswer, isCorrect: q.correctAnswer === ans };
  });
  res.json({score: attempt.score, total: attempt.total, detailed, attempt});
});

export default router;
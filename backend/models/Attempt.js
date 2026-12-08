import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  answers: [Number],
  category: { type: String, default: '' },
  questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  score: Number,
  total: Number,
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model("Attempt", schema);
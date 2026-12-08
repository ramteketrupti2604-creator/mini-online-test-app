import mongoose from "mongoose";
const schema = new mongoose.Schema({
  questionText: String,
  options: [String],
  correctAnswer: Number,
  category: String
});
export default mongoose.model("Question", schema);
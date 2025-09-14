import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId, // ✅ Correct type
    ref: "User",                          // ✅ Must match your User model name
    required: true,
  },
});

/**                                      
 * @type {import("mongoose").Model}
 */
const Task = mongoose.model("Task", taskSchema);

export default Task;

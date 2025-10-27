const { default: mongoose } = require("mongoose");


const memorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  summary: String,
  context: [String],
  createdAt: { type: Date, default: Date.now }
})

export const Memory = mongoose.model("Memory", memorySchema)
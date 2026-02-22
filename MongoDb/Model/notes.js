const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: String,
    user_id: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notes", noteSchema);
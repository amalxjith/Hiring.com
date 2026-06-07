const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: {
      type: String,
      unique: true,
    },
    password: String,

    role: {
      type: String,
      enum: ["candidate", "employer", "admin"],
      default: "candidate",
    },

    skills: [String],

    bio: String,

    companyName: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
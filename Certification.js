const mongoose = require("mongoose");

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    provider: { type: String, default: "" },
    certificateLink: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Certification", certificationSchema);


const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri || mongoUri.includes("xxxxx")) {
      console.warn("MongoDB URI is not configured. Database features are unavailable.");
      return;
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
  }
};

module.exports = connectDB;

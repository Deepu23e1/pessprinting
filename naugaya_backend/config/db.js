const mongoose = require("mongoose");

function connectDB() {
  const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/naugaya_backend";
  
  mongoose
    .connect(mongoURI)
    .then(() => {
      console.log("✅ MongoDB connected successfully");
    })
    .catch((err) => {
      console.error("❌ MongoDB connection error:");
      if (err.code === 'ECONNREFUSED') {
        console.error("   → MongoDB server is not running!");
        console.error("   → Please start MongoDB service:");
        console.error("     Windows: net start MongoDB");
        console.error("     Or start MongoDB manually from Services");
      } else {
        console.error("   →", err.message);
      }
      // Don't exit the process, let the app continue (optional)
      // process.exit(1);
    });
}

module.exports = connectDB;

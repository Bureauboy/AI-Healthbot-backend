import mongoose from "mongoose";

const uri = "mongodb+srv://ai-healthbot:Qwerty12340@ai-healthbot-agent.t7i9mvl.mongodb.net/?retryWrites=true&w=majority&appName=ai-healthbot-agent";

mongoose.connect(uri)
  .then(() => {
    console.log("✅ MongoDB connected successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

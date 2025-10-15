import mongoose from "mongoose";
import { logger } from "./logger";

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://ai-healthbot:Qwerty1234@ai-healthbot-agent.t7i9mvl.mongodb.net/ai-healthbot?retryWrites=true&w=majority&appName=ai-healthbot-agent";


export const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        logger.info("Connected to MongoDB Atlas");
    } catch (error) {
        logger.error("Error connecting to MongoDB", error);
        process.exit(1);
    }
};
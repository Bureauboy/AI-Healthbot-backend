import dotenv from "dotenv";
dotenv.config();
import express, { Request, Response } from "express";
import { serve } from "inngest/express";
import { inngest } from "./inngest-setup";
import { functions as inngestFunctions } from "./inngest-setup";
import { logger } from "./utils/logger";
import { connectDB } from "./utils/db";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { authRoutes } from "./routes/auth";
import { errorHandler } from "./middleware/errorHandler";
import chatRouter from "./routes/chat";
import moodRouter from "./routes/mood";
import activityRouter from "./routes/activity";
import mongoose from "mongoose";


const app = express();
const PORT = 3001;

//middleware 
app.use(cors({
    origin: "http://localhost:3000", // your Next.js frontend URL
    credentials: true,               // allow cookies/auth headers if needed
  }));
  
app.use(helmet());
app.use(morgan("dev"));



// parse JSON body
app.use(express.json());

// set up inngest endpoint
app.use("/api/inngest", serve({ client: inngest, functions: inngestFunctions }));


// routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRouter);
app.use("/api/mood", moodRouter);
app.use("/api/activity", activityRouter);

//error handler
app.use(errorHandler);


const startServer = async () => {
    try {

        //await to database
        await connectDB();
        const PORT = process.env.PORT || 3001;
        app.listen(PORT, () => {
            logger.info(`Server is running on ${PORT}`);
            logger.info(`Inngest endpoint available at http://localhost:${PORT}/api/inngest`);
        });
    } catch (error) {
        logger.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();

// Keep the process alive for debugging
process.stdin.resume();





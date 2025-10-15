import { Request, Response, NextFunction } from "express";
import { Activity } from "../models/Activity";
import { logger } from "../utils/logger";

// log a new activity
export const logActivity = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Ensure req.user exists (set by auth middleware)
        if (!req.user || !req.user._id) {
            console.error("req.user is undefined or missing _id");
            return res.status(401).json({ 
                success: false, 
                message: "User not authenticated" 
            });
        }

        const userId = req.user._id;
        const { type, name, description, duration, difficulty, feedback } = req.body;

        // Validate required fields (you can adjust based on your schema)
        if (!type || !name || !description) {
            return res.status(400).json({ 
                success: false, 
                message: "type, name, and description are required" 
            });
        }

        // Create new activity
        const activity = new Activity({
            userId,
            type,
            name,
            description,
            duration,
            difficulty,
            feedback,
            timestamp: new Date(),
        });

        await activity.save();
        logger.info(`Activity logged for user ${userId}`);

        res.status(201).json({
            success: true,
            data: activity,
        });
    } catch (error) {
        console.error("Detailed Activity Logging Error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Something went wrong while logging activity",
            error: error instanceof Error ? error.message : error
        });
    }
    
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMood = void 0;
const Mood_1 = require("../models/Mood");
const logger_1 = require("../utils/logger");
// Allowed score values or mood types (adjust based on your schema)
const allowedScores = [1, 2, 3, 4, 5]; // example, if you have a score range
// You can also add enum for context or activities if needed
const createMood = async (req, res, next) => {
    try {
        // Log request data for debugging
        console.log("req.user:", req.user);
        console.log("req.body:", req.body);
        const userId = req.user?._id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "User not authenticated" });
        }
        const { score, note, context, activities } = req.body;
        // Validate required fields
        if (score === undefined || score === null) {
            return res.status(400).json({ success: false, message: "Score is required" });
        }
        if (!allowedScores.includes(score)) {
            return res.status(400).json({
                success: false,
                message: `Invalid score. Allowed values: ${allowedScores.join(", ")}`
            });
        }
        // Create mood entry
        const mood = new Mood_1.Mood({
            userId,
            score,
            note,
            context,
            activities,
            timestamp: new Date(),
        });
        await mood.save();
        logger_1.logger.info(`Mood logged for user ${userId}`);
        return res.status(201).json({
            success: true,
            data: mood,
        });
    }
    catch (error) {
        console.error("Error creating mood:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while creating mood",
            error: error instanceof Error ? error.message : error
        });
    }
};
exports.createMood = createMood;

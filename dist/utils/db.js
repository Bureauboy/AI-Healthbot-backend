"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const logger_1 = require("./logger");
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://bureauboy369_db_user:kgLpjLFgNeWQDPVn@ai-healthbot-agent.t7i9mvl.mongodb.net/?retryWrites=true&w=majority&appName=ai-healthbot-agent";
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(MONGO_URI);
        logger_1.logger.info("Connected to MongoDB Atlas");
    }
    catch (error) {
        logger_1.logger.error("Error connecting to MongoDB", error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;

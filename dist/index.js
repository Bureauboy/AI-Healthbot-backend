"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const express_2 = require("inngest/express");
const inngest_1 = require("./inngest");
const inngest_2 = require("./inngest");
const logger_1 = require("./utils/logger");
const db_1 = require("./utils/db");
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const auth_1 = require("./routes/auth");
const errorHandler_1 = require("./middleware/errorHandler");
const chat_1 = __importDefault(require("./routes/chat"));
const mood_1 = __importDefault(require("./routes/mood"));
const activity_1 = __importDefault(require("./routes/activity"));
const app = (0, express_1.default)();
const PORT = 3001;
//middleware 
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use((0, morgan_1.default)("dev"));
// parse JSON body
app.use(express_1.default.json());
// set up inngest endpoint
app.use("/api/inngest", (0, express_2.serve)({ client: inngest_1.inngest, functions: inngest_2.functions }));
// routes
app.use("/api/auth", auth_1.authRoutes);
app.use("/chat", chat_1.default);
app.use("/api/mood", mood_1.default);
app.use("/api/activity", activity_1.default);
//error handler
app.use(errorHandler_1.errorHandler);
const startServer = async () => {
    try {
        //await to database
        await (0, db_1.connectDB)();
        const PORT = process.env.PORT || 3001;
        app.listen(PORT, () => {
            logger_1.logger.info(`Server is running on ${PORT}`);
            logger_1.logger.info(`Inngest endpoint available at http://localhost:${PORT}/api/inngest`);
        });
    }
    catch (error) {
        logger_1.logger.error("Failed to start server:", error);
        process.exit(1);
    }
};
startServer();
// Keep the process alive for debugging
process.stdin.resume();

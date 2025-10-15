import mongoose, { Schema, Document } from "mongoose";

export interface IChatMessage {
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
    metadata?: {
        technique?: string;
        goal?: string;
        progress: any[];
        analysis?: any;
    };
}

export interface IChatSession extends Document {
    sessionId: string;
    userId: mongoose.Types.ObjectId;
    messages: IChatMessage[];
    startTime: Date;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}

const chatMessageSchema = new Schema<IChatMessage>({
    role: {
        type: String,
        enum: ["user", "assistant"],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    metadata: {
        technique: String,
        goal: String,
        progress: [Schema.Types.Mixed],
        analysis: Schema.Types.Mixed,
    },
});

const chatSessionSchema = new Schema<IChatSession> (
    {
        sessionId: {
            type: String,
            required: true,
            unique: true,
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        messages: [chatMessageSchema],
        startTime: {
            type: Date,
            default: Date.now,
        },
        status: {
            type: String,
            default: "active",
        },
    },
    {
        timestamps: true
    }
);

export const ChatSession = mongoose.model<IChatSession>(
    "ChatSession",
    chatSessionSchema
);
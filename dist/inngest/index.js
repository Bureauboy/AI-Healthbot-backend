"use strict";
// src/inngest/index.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.functions = exports.inngest = void 0;
const inngest_1 = __importDefault(require("inngest"));
const aiFunctions_1 = require("./aiFunctions");
// If you have other functions in Functions.ts you want to include,
// you would import them here as well. Let's assume for now it's just aiFunctions.
// 1. Create and export the client
exports.inngest = new inngest_1.default({ id: "ai-healthbot" });
// 2. Collect all functions from other files into ONE array and export it
exports.functions = [
    ...aiFunctions_1.functions,
];

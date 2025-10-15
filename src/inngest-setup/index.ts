// src/inngest/index.ts

const { Inngest } = require("inngest");// <-- CORRECTED: Use a named import for the class
import { functions as aiFunctions } from "./aiFunctions";

// 1. Create and export the client
// This will now work because 'Inngest' is the correct class
export const inngest = new Inngest({ id: "ai-healthbot" });

// 2. Collect all functions from other files into ONE array and export it
export const functions = [
  ...aiFunctions,
];
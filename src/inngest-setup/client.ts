// src/inngest/client.ts

const InngestModule = require("inngest");

// --- DIAGNOSTIC LOG ---
// This will print the structure of the imported module to the console.
console.log("--- Inspecting 'inngest' module ---");
console.log(InngestModule);
console.log("------------------------------------");
// --- END DIAGNOSTIC LOG ---

const Inngest = InngestModule.Inngest || InngestModule.default || InngestModule;

if (typeof Inngest !== 'function') {
    console.error("FATAL ERROR: Could not resolve the Inngest constructor from the 'inngest' package.");
    process.exit(1);
}

export const inngest = new Inngest({ id: "ai-healthbot" });
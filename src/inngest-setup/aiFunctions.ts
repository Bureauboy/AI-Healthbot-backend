// import { inngest } from "./client";
// import { GoogleGenAI } from "@google/genai";
// import { logger } from "../utils/logger";
// import { err } from "inngest/types";

// const genAI = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY || 'AIzaSyA5pOeB3mjnrCgUxVhqOVxLWwKJgFZpYkU'
// });

// // function to handle chat message processing
// export const porcessChatMessage = inngest.createFunction({
//         id: "process-chat-message",
//     },
//     { event: "therapy/session.message" },
//     async ({ event, step }) => {
//         try {
//             const {
//                 message, history, memory = {
//                     userProfile: {
//                         preferences: {},
//                     },
//                     sessionContent: {
//                         conversationTheme: [],
//                         currentTechnique: [],
//                     },
//                 },
//                 goals = [],
//                 systemPrompt
//             } = event.data;

//             logger.info("Processing chat message:", {
//                 message,
//                 historyLength: history?.length,
//             });

//             //analyze the message using Gemini
//             const analysis = await step.run("analyze-message", async () => {
//                 try {
//                     const pormpt = `Analyze this therapy message and provide insights. Return
//                     ONLY a valid JSON object with no markdown formatting or additional text. 
//                     Message: ${message}
//                     Context: ${JSON.stringify({ message, goals })}
                    
//                     Required JSON structures:
//                     {
//                         "emotionalState": "string",
//                         "themes": ["string"],
//                         "risklevel": number,
//                         "recommendedApproach": "string",
//                         "progressIndicators": ["string]
//                     }`;
//                     const response = await genAI.models.generateContent({
//                         model: "gemini-2.0-flash",
//                         contents: "Explain how AI works in a few words", 
//                     });

//                     const text = response.text;
//                     logger.info("Received analysis from Gemini:", { text });

//                     const cleanText = text?.replace(/```json\n\n```/g, "").trim();
//                     const parsedAnalysis = JSON.parse(cleanText || "{}");

//                     logger.info("Successfully parsed analysis:", parsedAnalysis);
//                     return parsedAnalysis;
//                 } catch (error) {
//                     logger.error("Error in message analysis:", { error, message });

//                     return {
//                         emotionalState: "neutral",
//                         themes: [],
//                         riskLevel: 0,
//                         recommendedApproach: "supportive",
//                         progressIndicators: [],
//                     };
//                 }
//             });

//             //update memory based on analysis
//             const updatedMemory = await step.run("update-memory", async () => {
//                 if (analysis.emotionalState) {
//                     memory.userProfile.emotionalState.push(analysis.emotionalState);
//                 }
//                 if (analysis.Themes) {
//                     memory.sessionContent.conversationTheme.push(...analysis.themes);
//                 }
//                 if (analysis.riskLevel) {
//                     memory.userProfile.riskLevel = analysis.riskLevel;
//                 }
//                 return memory;
//             });

//             //if high risk is detected, trigger an alert
//             if(analysis.riskLevel > 4) {
//                 await step.run(`trigger-risk-alert`, async () => {
//                     logger.warn("High risk level detected in chat message", {
//                         message,
//                         riskLevel: analysis.riskLevel,
//                     });
//                 });
//             }

//             // generate therapeutic response
//             const response = await step.run("generate-response", async () => {
//                 try {
//                     const prompt = `${systemPrompt}
                    
//                     Based on the following context, generate a therauptic response:
//                     Message: ${message}
//                     Analysis: ${JSON.stringify(analysis)}
//                     Memory: ${JSON.stringify(memory)}
//                     Goals: ${JSON.stringify(goals)}
                    
//                     provide a response that:
//                     1. Addresses the immidiate emotional needs
//                     2. Usees appropriate therapeutic techniques
//                     3. Shoes empathy and understanding
//                     4. Maintains professional boundaries
//                     5. Considers saftey and well-being`;

//                     const geminiResponse = await genAI.models.generateContent({
//                         model: "gemini-2.0-flash",
//                         contents: prompt,
//                     });

//                     const results = geminiResponse.text;
//                     const responseText = results?.trim();

//                     logger.info("Generated response:", { responseText });

//                     return responseText;
//                 } catch(error) {
//                     logger.error("Error generating response:", { error, message });

//                     return "I'm here to support you. Could you tell me more about what's on your mind?"
//                 }
//             });

//             return {
//                 response,
//                 analysis,
//                 updatedMemory,
//             };

//         } catch (error) {
//             logger.error("Error in chat message processing:", {
//                 error,
//                 message: event.data.message,
//             });

//             throw error;
//             return {
//                 response: "I'm here to support you. Could you tell me more about what's on your mind?",
//                 analysis: {
//                     emotionalState: "neutral",
//                     themes: [],
//                     riskLevel: 0,
//                     recommendedApproach: "supprotive",
//                     progressIndicators: [],
//                 },
//                 updatedMemory: event.data.memory,
//             };

//         }
//     }
// );

            

// //function to analyze tehrapy session content
// export const analyzeTherapySession = inngest.createFunction(
//     {
//         id: "analyze-therapy-session",
//     },
//         { event: "therapy/session.created" },
//     async ({ event, step }) => {
//         try {
//             const sessionContent = await step.run("get-session-content", async () => {
//                 return event.data.notes || event.data.transcript;
//             });

//             //analyze the session with gemini
//             const analysis = await step.run("analyze-with-gemini", async () => {
//                 const prompt= `Analyze this therapy session and provide insights:
//                 Session Content: ${sessionContent}
                
//                 please provide:
//                 1. Key themes and topic discussed
//                 2. Emotional state analysis
//                 3. Potential areas of concern
//                 4. Recommendations for follow-up
//                 5. Progress Indicators
                
//                 Format the response as a JSON object.`;
                
//                 const response = await genAI.models.generateContent({
//                     model: "gemini-2.0-flash",
//                     contents: prompt,
//                 });

//                 const results = response.text;
//                 const responseText = results?.trim();

//                 return JSON.parse(responseText || "{}");
//             });

//             // store the analysis
//             await step.run("store-analysis", async () => {
//                 logger.info("Session analysis stored successfully");
//                 return analysis;
//             });

//             //if there are concerning indicators, trigger an alert
//             if(analysis.areasOfConcern?.length > 0){
//                 await step.run('trigger-concern-alert', async () => {
//                     logger.warn("Concerning indicators detected in session analysis", {
//                         sessionId: event.data.sessionId,
//                         concerns: analysis.areasOfConcern,
//                     });

//                     // add the logic here
//                 })
//             }

//             return {
//                 message: "Session analysis Completed",
//                 analysis,
//             };
//         } catch (error) {
//             logger.error("Error in therapy session analysis:", error)
//             throw error;
//         }
//     }
// );

// //function to generate personalized activity recommendations
// export const generateActivityRecommendations = inngest.createFunction(
//     {
//         id: "generate-activity-recommendations",
//     },
//     { event: "mood/updated" },
//     async ({ event, step }) => {}
// );

// export const functions = [porcessChatMessage, analyzeTherapySession];


import { inngest } from "./client";
import { GoogleGenAI } from "@google/genai";
import { logger } from "../utils/logger";
import { err } from "inngest/types";

// --- TYPE DEFINITIONS START ---
// Define the shape of the data for each of your events

type TherapyMessagePayload = {
  message: string;
  history: any[];
  memory?: any;
  goals?: any[];
  systemPrompt: string;
};

type TherapySessionPayload = {
  notes?: string;
  transcript?: string;
  sessionId: string;
};

type MoodUpdatedPayload = {
  // Define what you expect in the "mood/updated" event
  userId: string;
  currentMood: string;
};
// --- TYPE DEFINITIONS END ---


const genAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY ||'AIzaSyA5pOeB3mjnrCgUxVhqOVxLWwKJgFZpYkU'
});

// function to handle chat message processing
export const porcessChatMessage = inngest.createFunction({
        id: "process-chat-message",
    },
    { event: "therapy/session.message" },
    async ({ event, step }: { event: { data: TherapyMessagePayload }, step: any }) => {
        try {
            const {
                message, history, memory = {
                    userProfile: {
                        preferences: {},
                    },
                    sessionContent: {
                        conversationTheme: [],
                        currentTechnique: [],
                    },
                },
                goals = [],
                systemPrompt
            } = event.data;

            logger.info("Processing chat message:", {
                message,
                historyLength: history?.length,
            });

            //analyze the message using Gemini
            const analysis = await step.run("analyze-message", async () => {
                try {
                    const pormpt = `Analyze this therapy message and provide insights. Return
                    ONLY a valid JSON object with no markdown formatting or additional text. 
                    Message: ${message}
                    Context: ${JSON.stringify({ message, goals })}
                    
                    Required JSON structures:
                    {
                        "emotionalState": "string",
                        "themes": ["string"],
                        "risklevel": number,
                        "recommendedApproach": "string",
                        "progressIndicators": ["string]
                    }`;
                    const response = await genAI.models.generateContent({
                        model: "gemini-2.0-flash",
                        contents: "Explain how AI works in a few words", 
                    });

                    const text = response.text;
                    logger.info("Received analysis from Gemini:", { text });

                    const cleanText = text?.replace(/```json\n\n```/g, "").trim();
                    const parsedAnalysis = JSON.parse(cleanText || "{}");

                    logger.info("Successfully parsed analysis:", parsedAnalysis);
                    return parsedAnalysis;
                } catch (error) {
                    logger.error("Error in message analysis:", { error, message });

                    return {
                        emotionalState: "neutral",
                        themes: [],
                        riskLevel: 0,
                        recommendedApproach: "supportive",
                        progressIndicators: [],
                    };
                }
            });

            //update memory based on analysis
            const updatedMemory = await step.run("update-memory", async () => {
                if (analysis.emotionalState) {
                    memory.userProfile.emotionalState.push(analysis.emotionalState);
                }
                if (analysis.Themes) {
                    memory.sessionContent.conversationTheme.push(...analysis.themes);
                }
                if (analysis.riskLevel) {
                    memory.userProfile.riskLevel = analysis.riskLevel;
                }
                return memory;
            });

            //if high risk is detected, trigger an alert
            if(analysis.riskLevel > 4) {
                await step.run(`trigger-risk-alert`, async () => {
                    logger.warn("High risk level detected in chat message", {
                        message,
                        riskLevel: analysis.riskLevel,
                    });
                });
            }

            // generate therapeutic response
            const response = await step.run("generate-response", async () => {
                try {
                    const prompt = `${systemPrompt}
                    
                    Based on the following context, generate a therauptic response:
                    Message: ${message}
                    Analysis: ${JSON.stringify(analysis)}
                    Memory: ${JSON.stringify(memory)}
                    Goals: ${JSON.stringify(goals)}
                    
                    provide a response that:
                    1. Addresses the immidiate emotional needs
                    2. Usees appropriate therapeutic techniques
                    3. Shoes empathy and understanding
                    4. Maintains professional boundaries
                    5. Considers saftey and well-being`;

                    const geminiResponse = await genAI.models.generateContent({
                        model: "gemini-2.0-flash",
                        contents: prompt,
                    });

                    const results = geminiResponse.text;
                    const responseText = results?.trim();

                    logger.info("Generated response:", { responseText });

                    return responseText;
                } catch(error) {
                    logger.error("Error generating response:", { error, message });

                    return "I'm here to support you. Could you tell me more about what's on your mind?"
                }
            });

            return {
                response,
                analysis,
                updatedMemory,
            };

        } catch (error) {
            logger.error("Error in chat message processing:", {
                error,
                message: event.data.message,
            });

            throw error;
            return {
                response: "I'm here to support you. Could you tell me more about what's on your mind?",
                analysis: {
                    emotionalState: "neutral",
                    themes: [],
                    riskLevel: 0,
                    recommendedApproach: "supprotive",
                    progressIndicators: [],
                },
                updatedMemory: event.data.memory,
            };

        }
    }
);

        

//function to analyze tehrapy session content
export const analyzeTherapySession = inngest.createFunction(
    {
        id: "analyze-therapy-session",
    },
        { event: "therapy/session.created" },
    async ({ event, step }: { event: { data: TherapySessionPayload }, step: any }) => {
        try {
            const sessionContent = await step.run("get-session-content", async () => {
                return event.data.notes || event.data.transcript;
            });

            //analyze the session with gemini
            const analysis = await step.run("analyze-with-gemini", async () => {
                const prompt= `Analyze this therapy session and provide insights:
                Session Content: ${sessionContent}
                
                please provide:
                1. Key themes and topic discussed
                2. Emotional state analysis
                3. Potential areas of concern
                4. Recommendations for follow-up
                5. Progress Indicators
                
                Format the response as a JSON object.`;
                
                const response = await genAI.models.generateContent({
                    model: "gemini-2.0-flash",
                    contents: prompt,
                });

                const results = response.text;
                const responseText = results?.trim();

                return JSON.parse(responseText || "{}");
            });

            // store the analysis
            await step.run("store-analysis", async () => {
                logger.info("Session analysis stored successfully");
                return analysis;
            });

            //if there are concerning indicators, trigger an alert
            if(analysis.areasOfConcern?.length > 0){
                await step.run('trigger-concern-alert', async () => {
                    logger.warn("Concerning indicators detected in session analysis", {
                        sessionId: event.data.sessionId,
                        concerns: analysis.areasOfConcern,
                    });

                    // add the logic here
                })
            }

            return {
                message: "Session analysis Completed",
                analysis,
            };
        } catch (error) {
            logger.error("Error in therapy session analysis:", error)
            throw error;
        }
    }
);

//function to generate personalized activity recommendations
export const generateActivityRecommendations = inngest.createFunction(
    {
        id: "generate-activity-recommendations",
    },
    { event: "mood/updated" },
    async ({ event, step }: { event: { data: MoodUpdatedPayload }, step: any }) => {}
);

export const functions = [porcessChatMessage, analyzeTherapySession];
export interface InngestEvent {
  name: string;
  data: {
    message: string;
    history: any[];
    memory: {
      userProfile: {
        emotionalState: any[];
        riskLevel: number;
        preferences: Record<string, any>;
      };
      sessionContext: {
        conversationThemes: string[];
        currentTechnique: string | null;
      };
    };
    goals: any[];
    systemPrompt: string;
  };
}

export interface InngestSessionResponse {
  // Add properties as needed when this interface is used
}

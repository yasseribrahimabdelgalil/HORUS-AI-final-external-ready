export interface AIAnalysisRequest {
  audience: 'company' | 'individual' | 'blogger' | 'seller';
  prompt: string;
  context?: Record<string, unknown>;
}

export interface AIAnalysisResponse {
  summary: string;
  followUpQuestions: string[];
}

export async function analyzeWithAI(request: AIAnalysisRequest): Promise<AIAnalysisResponse> {
  return {
    summary: `AI analysis placeholder for ${request.audience}. Connect your preferred AI provider later using backend-only keys.`,
    followUpQuestions: [
      'What metric matters most for this analysis?',
      'Do you want a trend summary or a diagnostic summary?',
    ],
  };
}

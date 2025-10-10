import { AIRequest, AIFeatureType, TranslationRequest, GrammarSuggestion, AISettings } from '../types';

class AIService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
  private geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;

  private getAuthHeaders() {
    const token = localStorage.getItem('auth_token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }

  async processText(type: AIFeatureType, text: string, options?: any): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/process`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({
          type,
          text,
          options,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to process text with AI');
      }

      const data = await response.json();
      return data.result;
    } catch (error) {
      console.error('AI processing error:', error);
      throw error;
    }
  }

  async summarizeText(text: string, length: 'short' | 'medium' | 'long' = 'medium'): Promise<string> {
    const lengthInstructions = {
      short: 'in 1-2 sentences',
      medium: 'in 3-4 sentences',
      long: 'in a detailed paragraph'
    };

    return this.processText('summarize', text, { 
      instruction: `Summarize this text ${lengthInstructions[length]}` 
    });
  }

  async expandText(text: string, style: 'detailed' | 'creative' | 'professional' = 'detailed'): Promise<string> {
    const styleInstructions = {
      detailed: 'with more details and examples',
      creative: 'with creative language and imagery',
      professional: 'in a professional and formal tone'
    };

    return this.processText('expand', text, { 
      instruction: `Expand this text ${styleInstructions[style]}` 
    });
  }

  async rewriteText(text: string, tone: 'professional' | 'casual' | 'concise'): Promise<string> {
    const toneInstructions = {
      professional: 'Rewrite this text in a professional, formal tone',
      casual: 'Rewrite this text in a casual, friendly tone',
      concise: 'Rewrite this text to be more concise and to the point'
    };

    return this.processText(`rewrite_${tone}` as AIFeatureType, text, { 
      instruction: toneInstructions[tone] 
    });
  }

  async generateTags(text: string, maxTags: number = 5): Promise<string[]> {
    try {
      const result = await this.processText('generate_tags', text, { 
        maxTags,
        instruction: `Generate ${maxTags} relevant tags for this text. Return only the tags separated by commas.`
      });
      
      return result.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag.length > 0);
    } catch (error) {
      console.error('Tag generation error:', error);
      return [];
    }
  }

  async generateTitle(text: string): Promise<string> {
    return this.processText('generate_title', text, { 
      instruction: 'Generate a concise, engaging title for this text content' 
    });
  }

  async continueWriting(text: string, style: 'same' | 'creative' | 'informative' = 'same'): Promise<string> {
    const styleInstructions = {
      same: 'Continue writing in the same style and tone',
      creative: 'Continue writing with more creativity and flair',
      informative: 'Continue writing with more informative content'
    };

    return this.processText('continue_writing', text, { 
      instruction: styleInstructions[style] 
    });
  }

  async checkGrammar(text: string): Promise<GrammarSuggestion[]> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/grammar-check`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to check grammar');
      }

      const data = await response.json();
      return data.suggestions || [];
    } catch (error) {
      console.error('Grammar check error:', error);
      return [];
    }
  }

  async translateText(request: TranslationRequest): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/translate`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error('Failed to translate text');
      }

      const data = await response.json();
      return data.translation;
    } catch (error) {
      console.error('Translation error:', error);
      throw error;
    }
  }

  async getAIRequests(): Promise<AIRequest[]> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/requests`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch AI requests');
      }

      const requests = await response.json();
      return requests.map((request: any) => ({
        ...request,
        createdAt: new Date(request.createdAt),
        completedAt: request.completedAt ? new Date(request.completedAt) : undefined,
      }));
    } catch (error) {
      console.error('Get AI requests error:', error);
      return [];
    }
  }

  async getAISettings(): Promise<AISettings> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/settings`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch AI settings');
      }

      return await response.json();
    } catch (error) {
      console.error('Get AI settings error:', error);
      // Return default settings
      return {
        model: 'gemini-pro',
        temperature: 0.7,
        maxTokens: 1000,
        enableAutoSuggestions: true,
        enableGrammarCheck: true,
        preferredLanguage: 'en',
      };
    }
  }

  async updateAISettings(settings: Partial<AISettings>): Promise<AISettings> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/settings`, {
        method: 'PATCH',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(settings),
      });

      if (!response.ok) {
        throw new Error('Failed to update AI settings');
      }

      return await response.json();
    } catch (error) {
      console.error('Update AI settings error:', error);
      throw error;
    }
  }

  // Direct Gemini API integration (fallback)
  private async callGeminiAPI(prompt: string, options?: any): Promise<string> {
    if (!this.geminiApiKey) {
      throw new Error('Gemini API key not configured');
    }

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.geminiApiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: options?.temperature || 0.7,
            maxOutputTokens: options?.maxTokens || 1000,
          }
        }),
      });

      if (!response.ok) {
        throw new Error('Gemini API request failed');
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }

  // Utility methods
  getAvailableLanguages(): Array<{ code: string; name: string }> {
    return [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Spanish' },
      { code: 'fr', name: 'French' },
      { code: 'de', name: 'German' },
      { code: 'it', name: 'Italian' },
      { code: 'pt', name: 'Portuguese' },
      { code: 'ru', name: 'Russian' },
      { code: 'ja', name: 'Japanese' },
      { code: 'ko', name: 'Korean' },
      { code: 'zh', name: 'Chinese' },
    ];
  }

  estimateTokens(text: string): number {
    // Rough estimation: 1 token ≈ 4 characters
    return Math.ceil(text.length / 4);
  }
}

export const aiService = new AIService();
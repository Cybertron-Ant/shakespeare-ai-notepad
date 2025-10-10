import { useState, useCallback } from 'react';
import { AIFeatureType, GrammarSuggestion, TranslationRequest } from '../types';
import { aiService } from '../services/aiService';

export const useAI = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<string | null>(null);

  const processText = useCallback(async (type: AIFeatureType, text: string, options?: any): Promise<string> => {
    try {
      setIsProcessing(true);
      setError(null);
      
      const result = await aiService.processText(type, text, options);
      setLastResult(result);
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'AI processing failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const summarize = useCallback(async (text: string, length: 'short' | 'medium' | 'long' = 'medium'): Promise<string> => {
    return processText('summarize', text, { length });
  }, [processText]);

  const expand = useCallback(async (text: string, style: 'detailed' | 'creative' | 'professional' = 'detailed'): Promise<string> => {
    return processText('expand', text, { style });
  }, [processText]);

  const rewrite = useCallback(async (text: string, tone: 'professional' | 'casual' | 'concise'): Promise<string> => {
    return processText(`rewrite_${tone}` as AIFeatureType, text, { tone });
  }, [processText]);

  const generateTags = useCallback(async (text: string, maxTags: number = 5): Promise<string[]> => {
    try {
      setIsProcessing(true);
      setError(null);
      
      const tags = await aiService.generateTags(text, maxTags);
      return tags;
    } catch (err: any) {
      const errorMessage = err.message || 'Tag generation failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const generateTitle = useCallback(async (text: string): Promise<string> => {
    return processText('generate_title', text);
  }, [processText]);

  const continueWriting = useCallback(async (text: string, style: 'same' | 'creative' | 'informative' = 'same'): Promise<string> => {
    return processText('continue_writing', text, { style });
  }, [processText]);

  const checkGrammar = useCallback(async (text: string): Promise<GrammarSuggestion[]> => {
    try {
      setIsProcessing(true);
      setError(null);
      
      const suggestions = await aiService.checkGrammar(text);
      return suggestions;
    } catch (err: any) {
      const errorMessage = err.message || 'Grammar check failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const translate = useCallback(async (request: TranslationRequest): Promise<string> => {
    try {
      setIsProcessing(true);
      setError(null);
      
      const translation = await aiService.translateText(request);
      setLastResult(translation);
      return translation;
    } catch (err: any) {
      const errorMessage = err.message || 'Translation failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearResult = useCallback(() => {
    setLastResult(null);
  }, []);

  return {
    isProcessing,
    error,
    lastResult,
    summarize,
    expand,
    rewrite,
    generateTags,
    generateTitle,
    continueWriting,
    checkGrammar,
    translate,
    clearError,
    clearResult,
  };
};
"use server";

import {
  getRecommendations,
  type RecommendationsInput,
  type RecommendationsOutput,
} from "@/ai/flows/ai-powered-recommendation";

export async function getAiRecommendations(
  input: RecommendationsInput
): Promise<RecommendationsOutput> {
  const result = await getRecommendations(input);
  return result;
}

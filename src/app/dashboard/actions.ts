"use server";

import { generatePracticeQuestions } from "@/ai/flows/generate-practice-questions";
import type { Question } from "@/lib/types";

export async function getPracticeQuestions(
  subject: string,
  gradeLevel: number,
  numQuestions: number = 5
): Promise<{ questions: Question[] } | { error: string }> {
  try {
    const result = await generatePracticeQuestions({
      subject,
      gradeLevel,
      numQuestions,
    });
    return result;
  } catch (error) {
    console.error("Error generating practice questions:", error);
    return {
      error: "Failed to generate questions. Please try again later.",
    };
  }
}

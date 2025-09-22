// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating practice questions on a specific STEM subject.
 *
 * - generatePracticeQuestions - A function that takes a subject and grade level and returns a set of practice questions and answers.
 * - GeneratePracticeQuestionsInput - The input type for the generatePracticeQuestions function.
 * - GeneratePracticeQuestionsOutput - The return type for the generatePracticeQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePracticeQuestionsInputSchema = z.object({
  subject: z
    .string()
    .describe('The STEM subject for which to generate questions.'),
  gradeLevel: z
    .number()
    .min(6)
    .max(12)
    .describe('The grade level for which to generate questions (6-12).'),
  numQuestions: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of questions to generate, up to 10.'),
});
export type GeneratePracticeQuestionsInput = z.infer<
  typeof GeneratePracticeQuestionsInputSchema
>;

const GeneratePracticeQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The practice question.'),
      answer: z.string().describe('The answer to the practice question.'),
    })
  ).
describe('An array of practice questions and their corresponding answers.'),
});
export type GeneratePracticeQuestionsOutput = z.infer<
  typeof GeneratePracticeQuestionsOutputSchema
>;

export async function generatePracticeQuestions(
  input: GeneratePracticeQuestionsInput
): Promise<GeneratePracticeQuestionsOutput> {
  return generatePracticeQuestionsFlow(input);
}

const generatePracticeQuestionsPrompt = ai.definePrompt({
  name: 'generatePracticeQuestionsPrompt',
  input: {schema: GeneratePracticeQuestionsInputSchema},
  output: {schema: GeneratePracticeQuestionsOutputSchema},
  prompt: `You are an expert educator specializing in STEM subjects for grades 6-12.

You will generate a set of practice questions and answers for the given subject and grade level.

Subject: {{{subject}}}
Grade Level: {{{gradeLevel}}}
Number of Questions: {{{numQuestions}}}

Format each question and answer as follows:

{
  "question": "The question here",
  "answer": "The answer here"
}

Ensure that the questions are appropriate for the specified grade level and cover a range of topics within the subject.
Your response should be a JSON array of question and answer objects.

`,
});

const generatePracticeQuestionsFlow = ai.defineFlow(
  {
    name: 'generatePracticeQuestionsFlow',
    inputSchema: GeneratePracticeQuestionsInputSchema,
    outputSchema: GeneratePracticeQuestionsOutputSchema,
  },
  async input => {
    const {output} = await generatePracticeQuestionsPrompt(input);
    return output!;
  }
);

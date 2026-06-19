'use server';
/**
 * @fileOverview A Genkit flow for providing AI-powered suggestions to optimize a user's CV.
 *
 * - getProfileOptimizerSuggestions - A function that handles the CV optimization process.
 * - ProfileOptimizerSuggestionsInput - The input type for the getProfileOptimizerSuggestions function.
 * - ProfileOptimizerSuggestionsOutput - The return type for the getProfileOptimizerSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProfileOptimizerSuggestionsInputSchema = z.object({
  cvDataUri: z
    .string()
    .describe(
      "A PDF CV, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ProfileOptimizerSuggestionsInput = z.infer<
  typeof ProfileOptimizerSuggestionsInputSchema
>;

const ProfileOptimizerSuggestionsOutputSchema = z.object({
  overallSummary: z
    .string()
    .describe(
      "An overall summary of the CV's strengths and weaknesses, and general employability."
    ),
  keywordOptimizationSuggestions: z
    .string()
    .describe(
      'Suggestions for optimizing keywords in the CV to match job descriptions, including examples.'
    ),
  phrasingEnhancementSuggestions: z
    .string()
    .describe(
      'Suggestions for improving phrasing and clarity in the CV, including rephrased examples.'
    ),
  missingSectionsSuggestions: z
    .string()
    .describe(
      'Suggestions for any missing sections or information that would enhance the CV, with reasons why.'
    ),
  actionableSteps: z
    .string()
    .describe(
      'A bulleted list of clear, actionable steps the user can take to implement the suggestions.'
    ),
});
export type ProfileOptimizerSuggestionsOutput = z.infer<
  typeof ProfileOptimizerSuggestionsOutputSchema
>;

export async function getProfileOptimizerSuggestions(
  input: ProfileOptimizerSuggestionsInput
): Promise<ProfileOptimizerSuggestionsOutput> {
  return profileOptimizerSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'profileOptimizerPrompt',
  input: {schema: ProfileOptimizerSuggestionsInputSchema},
  output: {schema: ProfileOptimizerSuggestionsOutputSchema},
  prompt: `You are an expert career coach and recruitment specialist. Your goal is to analyze an uploaded CV (provided as a PDF) and provide concrete, actionable suggestions for improvement to a young job seeker. The suggestions should aim to increase their employability and make their profile more appealing to recruiters.

Analyze the following CV:

CV: {{media url=cvDataUri}}

Provide a comprehensive analysis focusing on the following areas:

1.  **Overall Summary**: Give a general overview of the CV's strengths, weaknesses, and its current level of employability.
2.  **Keyword Optimization**: Suggest specific keywords that could be added or modified to better match job descriptions. Provide examples of how these keywords could be integrated.
3.  **Phrasing Enhancements**: Identify areas where phrasing can be improved for clarity, impact, and professionalism. Offer rephrased examples.
4.  **Missing Sections/Information**: Point out any important sections or information that might be missing from the CV (e.g., summary, skills, achievements, projects, quantifiable results) and explain why they are important.
5.  **Actionable Steps**: Provide a bulleted list of clear, concise, and actionable steps the job seeker can take to implement your suggestions.

Ensure your response is structured in JSON format, adhering to the provided schema, with each suggestion type as a separate field.`,
});

const profileOptimizerSuggestionsFlow = ai.defineFlow(
  {
    name: 'profileOptimizerSuggestionsFlow',
    inputSchema: ProfileOptimizerSuggestionsInputSchema,
    outputSchema: ProfileOptimizerSuggestionsOutputSchema,
    model: 'googleai/gemini-1.5-flash-latest',
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate profile optimization suggestions.');
    }
    return output;
  }
);

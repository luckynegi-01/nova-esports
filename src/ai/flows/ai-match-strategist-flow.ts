'use server';
/**
 * @fileOverview An AI agent that analyzes historical esports data to predict tournament outcomes and suggest draft strategies.
 *
 * - aiMatchStrategist - A function that handles the AI match strategist process.
 * - AIMatchStrategistInput - The input type for the aiMatchStrategist function.
 * - AIMatchStrategistOutput - The return type for the aiMatchStrategist function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIMatchStrategistInputSchema = z.object({
  historicalMatchData: z.string().describe('Detailed historical esports match data, including past results, player statistics, and team compositions.'),
  tournamentDetails: z.string().describe('Details about the upcoming tournament, such as the game, format, and participating teams.'),
  teamContext: z.string().describe('Context about the specific team for which the strategy is being generated, including its name, current roster, and known strengths/weaknesses.'),
});
export type AIMatchStrategistInput = z.infer<typeof AIMatchStrategistInputSchema>;

const AIMatchStrategistOutputSchema = z.object({
  predictedWinner: z.string().describe('The AI\'s prediction for the winning team of the tournament.'),
  predictedOutcomeDetails: z.string().describe('An explanation and reasoning behind the predicted tournament outcome.'),
  draftStrategySuggestions: z.array(z.string()).describe('Optimal draft strategy suggestions for the specified team.'),
  keyInsights: z.array(z.string()).describe('Key insights derived from the analysis of the historical match data.'),
});
export type AIMatchStrategistOutput = z.infer<typeof AIMatchStrategistOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiMatchStrategistPrompt',
  input: { schema: AIMatchStrategistInputSchema },
  output: { schema: AIMatchStrategistOutputSchema },
  prompt: `You are an expert esports strategist and analyst. Your task is to analyze historical game data, predict tournament outcomes, and suggest optimal draft strategies for a given team. Provide a detailed analysis and actionable advice.

Tournament Details:
{{{tournamentDetails}}}

Team Context (for whom the strategy is being developed):
{{{teamContext}}}

Historical Match Data (provided in text format, analyze thoroughly):
{{{historicalMatchData}}}

Based on this information, please provide:
1.  **Predicted Winner**: Identify the most likely winning team for the tournament.
2.  **Predicted Outcome Details**: Explain the reasoning behind your prediction, citing trends, team performance, and player statistics from the historical data.
3.  **Draft Strategy Suggestions**: Offer specific, actionable draft strategy suggestions for the team described in 'Team Context'. This should include hero/champion picks, bans, and team composition considerations.
4.  **Key Insights**: Summarize the most critical insights gleaned from the historical match data that support your predictions and strategy.`,
});

const aiMatchStrategistFlow = ai.defineFlow(
  {
    name: 'aiMatchStrategistFlow',
    inputSchema: AIMatchStrategistInputSchema,
    outputSchema: AIMatchStrategistOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate match strategist output.');
    }
    return output;
  }
);

export async function aiMatchStrategist(input: AIMatchStrategistInput): Promise<AIMatchStrategistOutput> {
  return aiMatchStrategistFlow(input);
}

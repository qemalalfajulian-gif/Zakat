'use server';
/**
 * @fileOverview A Genkit flow for generating a report from file content.
 *
 * - generateReportFromFile - Analyzes text content to produce a structured report.
 * - ReportInput - The input type for the flow.
 * - ReportOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const ReportInputSchema = z.object({
  fileContent: z.string().describe('The text content of the file to be analyzed.'),
});
export type ReportInput = z.infer<typeof ReportInputSchema>;

export const ReportOutputSchema = z.object({
  totalPenerimaan: z.number().describe('The total amount of received funds (penerimaan).'),
  totalPenyaluran: z.number().describe('The total amount of distributed funds (penyaluran).'),
  transactionCount: z.number().describe('The total number of transactions found in the file.'),
  currency: z.string().describe('The currency code, e.g., IDR.'),
});
export type ReportOutput = z.infer<typeof ReportOutputSchema>;

const reportPrompt = ai.definePrompt({
    name: 'reportPrompt',
    input: { schema: ReportInputSchema },
    output: { schema: ReportOutputSchema },
    prompt: `You are an expert financial analyst. Analyze the following file content and extract the required financial data. The content could be in any format (like XML, CSV, or plain text). Your task is to intelligently parse it and return a structured JSON object.

Identify the total received funds (penerimaan), total distributed funds (penyaluran), and the total count of transactions. Assume the currency is IDR unless specified otherwise. If you cannot determine a value, return 0.

File Content:
\`\`\`
{{{fileContent}}}
\`\`\`
`,
});


export const generateReportFromFileFlow = ai.defineFlow(
  {
    name: 'generateReportFromFileFlow',
    inputSchema: ReportInputSchema,
    outputSchema: ReportOutputSchema,
  },
  async (input) => {
    const { output } = await reportPrompt(input);
    return output!;
  }
);


export async function generateReportFromFile(input: ReportInput): Promise<ReportOutput> {
    return generateReportFromFileFlow(input);
}

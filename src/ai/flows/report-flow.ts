'use server';
/**
 * @fileOverview A Genkit flow for generating a report from file content.
 *
 * - generateReportFromFile - Analyzes text content to produce a structured report.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { ReportInput, ReportOutput } from '@/types/report-types';
import { ReportInputSchema, ReportOutputSchema } from '@/types/report-types';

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


const generateReportFromFileFlow = ai.defineFlow(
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

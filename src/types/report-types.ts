import { z } from 'zod';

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

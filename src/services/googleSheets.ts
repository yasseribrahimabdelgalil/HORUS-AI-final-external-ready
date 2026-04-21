import { getEnvConfig } from '../config/platform';

export interface GoogleSheetConnectionConfig {
  spreadsheetId: string;
  range?: string;
  sheetName?: string;
}

export interface GoogleSheetPreview {
  columns: string[];
  rows: Array<Record<string, string | number | null>>;
  rowCount: number;
}

export function isGoogleSheetsReady(): boolean {
  const env = getEnvConfig();
  return Boolean(env.GOOGLE_CLIENT_ID);
}

export async function connectGoogleSheet(config: GoogleSheetConnectionConfig): Promise<GoogleSheetPreview> {
  // Placeholder implementation until real OAuth + API keys are provided.
  return {
    columns: ['date', 'value', 'source'],
    rows: [
      { date: '2026-04-01', value: 120, source: config.sheetName || 'Sheet1' },
      { date: '2026-04-02', value: 145, source: config.sheetName || 'Sheet1' },
    ],
    rowCount: 2,
  };
}

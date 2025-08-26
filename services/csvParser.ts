
export const parseCSV = (csvText: string): Record<string, string>[] => {
  // Normalize line endings
  const lines = csvText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim().split('\n');
  
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(header => header.trim());
  const data: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    // Basic CSV value parsing: handles simple cases, not commas within quotes
    const values = lines[i].split(',').map(value => value.trim());
    if (values.length === headers.length) {
      const entry: Record<string, string> = {};
      headers.forEach((header, index) => {
        // Remove quotes if they exist at the start and end
        entry[header] = values[index].replace(/^"|"$/g, '');
      });
      data.push(entry);
    }
  }
  return data;
};

const MAX_SAMPLE_ROWS = 50; // 50 from top, 50 from bottom

export const createCsvSample = (csvText: string): { sample: string; totalRows: number } => {
  const lines = csvText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim().split('\n');
  
  if (lines.length < 2) { // Handle empty or header-only files
    return { sample: csvText, totalRows: 0 };
  }

  const header = lines[0];
  const dataRows = lines.slice(1);
  const totalRows = dataRows.length;

  if (totalRows <= MAX_SAMPLE_ROWS * 2) {
    return { sample: csvText, totalRows };
  }

  const topRows = dataRows.slice(0, MAX_SAMPLE_ROWS);
  const bottomRows = dataRows.slice(totalRows - MAX_SAMPLE_ROWS);

  const sample = [
    header,
    ...topRows,
    `\n... (${totalRows - MAX_SAMPLE_ROWS * 2} rows omitted) ...\n`,
    ...bottomRows
  ].join('\n');

  return { sample, totalRows };
};

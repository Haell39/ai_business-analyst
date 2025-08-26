
export interface KPI {
  name: string;
  value: string;
  insight: string;
}

export interface Trend {
  title: string;
  description: string;
}

export interface Suggestion {
  title: string;
  description: string;
}

export interface ChartSuggestion {
  chartType: 'bar' | 'line' | 'pie';
  title: string;
  xKey: string;
  yKey: string;
}

export interface AnalysisResult {
  summary: string;
  kpis: KPI[];
  trends: Trend[];
  suggestions: Suggestion[];
  chartSuggestions: ChartSuggestion[];
}

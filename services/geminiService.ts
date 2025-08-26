
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const analysisResponseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: 'A brief, high-level summary of the entire dataset, written for a business owner.',
    },
    kpis: {
      type: Type.ARRAY,
      description: '3-5 Key Performance Indicators (KPIs) extracted from the data.',
      items: {
        type: Type.OBJECT,
        required: ["name", "value", "insight"],
        properties: {
          name: { type: Type.STRING, description: 'Name of the KPI (e.g., Total Revenue, Average Order Value).' },
          value: { type: Type.STRING, description: 'Value of the KPI, formatted nicely (e.g., $150,000.00, 2,130 units).' },
          insight: { type: Type.STRING, description: 'A short sentence explaining the significance or context of this KPI.' },
        },
      },
    },
    trends: {
      type: Type.ARRAY,
      description: '2-3 significant and actionable trends or patterns observed in the data.',
      items: {
        type: Type.OBJECT,
        required: ["title", "description"],
        properties: {
          title: { type: Type.STRING, description: 'A short, clear title for the trend.' },
          description: { type: Type.STRING, description: 'A detailed explanation of the trend and what it means for the business.' },
        },
      },
    },
    suggestions: {
      type: Type.ARRAY,
      description: '2-3 concrete, actionable suggestions for the business owner to improve their business based on the data.',
      items: {
        type: Type.OBJECT,
        required: ["title", "description"],
        properties: {
          title: { type: Type.STRING, description: 'A short, clear title for the suggestion.' },
          description: { type: Type.STRING, description: 'A detailed explanation of the suggestion and its potential positive impact.' },
        },
      },
    },
    chartSuggestions: {
        type: Type.ARRAY,
        description: "2-3 suggestions for charts to visualize the data. Ensure xKey and yKey are valid column headers from the provided CSV.",
        items: {
            type: Type.OBJECT,
            required: ["chartType", "title", "xKey", "yKey"],
            properties: {
                chartType: { type: Type.STRING, description: "Type of chart. Must be one of: 'bar', 'line', or 'pie'." },
                title: { type: Type.STRING, description: "A descriptive title for the chart." },
                xKey: { type: Type.STRING, description: "The exact column name from the CSV to use for the X-axis (for bar/line) or labels (for pie)." },
                yKey: { type: Type.STRING, description: "The exact column name from the CSV to use for the Y-axis (for bar/line) or values (for pie)." }
            }
        }
    }
  },
   required: ["summary", "kpis", "trends", "suggestions", "chartSuggestions"],
};

export const analyzeCsvData = async (csvSample: string, totalRows: number): Promise<AnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are an expert business analyst specializing in helping small and medium-sized businesses (SMBs) thrive.
    Your task is to analyze the following CSV data sample and provide clear, simple, and actionable insights.
    The full dataset contains ${totalRows} rows. This sample includes the header, the first few rows, and the last few rows.
    Base your analysis on the provided sample, but keep in mind the total size of the dataset when discussing scale or volume.
    Avoid technical jargon. Communicate as if you are a friendly and helpful consultant.

    Here is the data sample:
    ---
    ${csvSample}
    ---

    Please provide a complete analysis in the requested JSON format.
    Make sure all suggested chart keys (xKey, yKey) EXACTLY match the column headers in the CSV data.
    The analysis should include a summary, key performance indicators, notable trends, and actionable suggestions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: analysisResponseSchema,
      },
    });
    
    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    // Basic validation to ensure the result matches the expected structure
    if (!result.summary || !result.kpis || !result.trends || !result.suggestions || !result.chartSuggestions) {
        throw new Error("The AI response is missing required fields.");
    }

    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes("token")) {
        throw new Error("The CSV file is too large to be processed, even with sampling. Please try a smaller file.");
    }
    throw new Error("The AI model could not process the data. It might be too complex or in an unexpected format.");
  }
};

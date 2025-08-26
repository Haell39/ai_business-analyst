
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { Dashboard } from './components/Dashboard';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { Welcome } from './components/Welcome';
import { Footer } from './components/Footer';
import { analyzeCsvData } from './services/geminiService';
import { parseCSV, createCsvSample } from './services/csvParser';
import type { AnalysisResult } from './types';

type AppState = 'idle' | 'loading' | 'success' | 'error';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('idle');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [parsedCsvData, setParsedCsvData] = useState<Record<string, string>[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  const handleFileAnalysis = useCallback(async (file: File) => {
    setAppState('loading');
    setFileName(file.name);
    setError(null);
    setAnalysisResult(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const csvText = e.target?.result as string;
        if (!csvText) {
          throw new Error("File is empty or could not be read.");
        }
        
        const parsedData = parseCSV(csvText);
        if (parsedData.length === 0) {
          throw new Error("CSV file is empty or improperly formatted. Please ensure it has a header row and data.");
        }
        setParsedCsvData(parsedData);
        
        const { sample, totalRows } = createCsvSample(csvText);
        const result = await analyzeCsvData(sample, totalRows);
        setAnalysisResult(result);
        setAppState('success');
      } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred during analysis.";
        setError(`Failed to analyze the file. ${errorMessage}`);
        setAppState('error');
      }
    };
    reader.onerror = () => {
      setError("Failed to read the file.");
      setAppState('error');
    };
    reader.readAsText(file);
  }, []);

  const handleReset = () => {
    setAppState('idle');
    setAnalysisResult(null);
    setParsedCsvData([]);
    setError(null);
    setFileName('');
  };

  const renderContent = () => {
    switch (appState) {
      case 'loading':
        return <LoadingState />;
      case 'success':
        return analysisResult && <Dashboard result={analysisResult} data={parsedCsvData} fileName={fileName} onReset={handleReset} />;
      case 'error':
        return <ErrorState message={error || "An unexpected error occurred."} onReset={handleReset} />;
      case 'idle':
      default:
        return (
          <>
            <Welcome />
            <FileUpload onFileSelect={handleFileAnalysis} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;

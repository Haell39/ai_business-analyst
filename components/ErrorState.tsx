
import React from 'react';

interface ErrorStateProps {
  message: string;
  onReset: () => void;
}

const ExclamationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);


export const ErrorState: React.FC<ErrorStateProps> = ({ message, onReset }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 bg-red-50 rounded-lg border border-red-200">
        <ExclamationIcon />
        <h2 className="mt-4 text-2xl font-semibold text-red-800">Analysis Failed</h2>
        <p className="mt-2 max-w-md text-red-700">{message}</p>
        <button 
            onClick={onReset} 
            className="mt-6 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
            Try Again
        </button>
    </div>
  );
};

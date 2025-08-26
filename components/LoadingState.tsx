
import React, { useState, useEffect } from 'react';

const messages = [
  "Analyzing your data...",
  "Identifying key trends...",
  "Generating actionable insights...",
  "Cross-referencing metrics...",
  "Building visualizations...",
  "Finalizing your report..."
];

export const LoadingState: React.FC = () => {
    const [message, setMessage] = useState(messages[0]);

    useEffect(() => {
        let index = 0;
        const intervalId = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2500);

        return () => clearInterval(intervalId);
    }, []);


    return (
        <div className="flex flex-col items-center justify-center text-center py-20">
            <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
            <h2 className="mt-6 text-2xl font-semibold text-gray-800">Running Analysis</h2>
            <p className="mt-2 text-gray-600">{message}</p>
        </div>
    );
};

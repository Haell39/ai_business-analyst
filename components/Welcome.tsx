
import React from 'react';

const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const TrendingUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);

const ShieldCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.417V12a9 9 0 01.44-2.829c.473-1.396 1.3-2.66 2.3-3.732Z" />
    </svg>
);

export const Welcome: React.FC = () => {
    return (
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Unlock Your Business Potential</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                Turn your raw data into a strategic advantage. Simply upload your CSV file and let our AI provide you with clear insights and actionable recommendations to grow your business.
            </p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600">
                        <LightbulbIcon />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">Instant Insights</h3>
                    <p className="mt-2 text-gray-500">Discover hidden trends and key performance indicators in seconds.</p>
                </div>
                 <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600">
                        <TrendingUpIcon />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">Actionable Advice</h3>
                    <p className="mt-2 text-gray-500">Get clear, simple suggestions to optimize your operations and strategy.</p>
                </div>
                 <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600">
                       <ShieldCheckIcon />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">Secure & Private</h3>
                    <p className="mt-2 text-gray-500">Your data is processed securely and is never stored on our servers.</p>
                </div>
            </div>
        </div>
    );
};

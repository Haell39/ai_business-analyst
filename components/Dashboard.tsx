import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import type { AnalysisResult } from '../types';

interface DashboardProps {
  result: AnalysisResult;
  data: Record<string, string>[];
  fileName: string;
  onReset: () => void;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-md transition-shadow hover:shadow-lg">
    <h3 className="text-xl font-semibold text-gray-800 mb-4">{title}</h3>
    <div className="h-72">
        {children}
    </div>
  </div>
);

const KPICard: React.FC<{ name: string, value: string, insight: string }> = ({ name, value, insight }) => (
    <div className="bg-white p-6 rounded-lg shadow-md transition-shadow hover:shadow-lg flex flex-col justify-between">
        <div>
            <p className="text-sm text-gray-500">{name}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <p className="text-sm text-gray-600 mt-2">{insight}</p>
    </div>
);

const InsightCard: React.FC<{ title: string, description: string, icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-md transition-shadow hover:shadow-lg">
        <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                {icon}
            </div>
            <div>
                <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                <p className="mt-1 text-gray-600">{description}</p>
            </div>
        </div>
    </div>
);


const renderChart = (chartSuggestion: AnalysisResult['chartSuggestions'][0], data: Record<string, string>[]) => {
    const { chartType, xKey, yKey } = chartSuggestion;
    
    const chartData = data.map(item => ({
        ...item,
        [yKey]: parseFloat(item[yKey]) || 0
    })).filter(item => item[xKey] && !isNaN(item[yKey] as number));

    if (chartData.length === 0) return <p className="text-center text-gray-500">Not enough data to display this chart.</p>;

    switch (chartType) {
        case 'bar':
            return (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={xKey} tick={{ fontSize: 12 }} angle={-20} textAnchor="end" height={50}/>
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: "12px" }}/>
                        <Bar dataKey={yKey} fill="#3b82f6" />
                    </BarChart>
                </ResponsiveContainer>
            );
        case 'line':
            return (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={xKey} tick={{ fontSize: 12 }} angle={-20} textAnchor="end" height={50}/>
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: "12px" }}/>
                        <Line type="monotone" dataKey={yKey} stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            );
        case 'pie': {
            const total = chartData.reduce((acc, entry) => acc + (entry[yKey] as number), 0);
            if (total === 0) return <p className="text-center text-gray-500">No data with positive values to display in pie chart.</p>;

            const THRESHOLD = 0.05; // Group slices smaller than 5%
            const mainSlices: Record<string, any>[] = [];
            let otherSlice = { [xKey]: 'Other', [yKey]: 0 };
            let otherCount = 0;

            chartData.forEach(entry => {
                const value = entry[yKey] as number;
                if (value / total < THRESHOLD) {
                    otherSlice[yKey] += value;
                    otherCount++;
                } else {
                    mainSlices.push(entry);
                }
            });
            
            mainSlices.sort((a, b) => (b[yKey] as number) - (a[yKey] as number));

            if (otherCount > 0) {
                mainSlices.push(otherSlice);
            }

            const finalData = mainSlices;
            
            const CustomTooltip = ({ active, payload }: any) => {
                if (active && payload && payload.length) {
                    const data = payload[0];
                    const percent = ((data.value / total) * 100).toFixed(1);
                    const formattedValue = new Intl.NumberFormat('en-US', {
                        style: 'decimal',
                        maximumFractionDigits: 2,
                    }).format(data.value);
                    return (
                        <div className="p-3 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-lg shadow-lg text-sm">
                            <p className="font-bold text-gray-800">{`${data.name}`}</p>
                            <p className="text-gray-600">{`Value: ${formattedValue}`}</p>
                            <p className="text-gray-600">{`Share: ${percent}%`}</p>
                        </div>
                    );
                }
                return null;
            };

            return (
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={finalData}
                            dataKey={yKey}
                            nameKey={xKey}
                            cx="50%"
                            cy="50%"
                            outerRadius="80%"
                            fill="#8884d8"
                            labelLine={false}
                        >
                            {finalData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend iconSize={12} wrapperStyle={{fontSize: "12px", bottom: -5}} />
                    </PieChart>
                </ResponsiveContainer>
            );
        }
        default:
            return <p>Unsupported chart type</p>;
    }
};

export const Dashboard: React.FC<DashboardProps> = ({ result, data, fileName, onReset }) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 bg-white rounded-lg shadow-md">
        <div>
            <h2 className="text-3xl font-bold text-gray-900">Analysis Dashboard</h2>
            <p className="text-gray-600 mt-1">Showing results for <span className="font-semibold text-blue-600">{fileName}</span></p>
        </div>
        <button onClick={onReset} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Analyze Another File
        </button>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Executive Summary</h3>
        <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-700 leading-relaxed">{result.summary}</p>
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Key Performance Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {result.kpis.map(kpi => <KPICard key={kpi.name} {...kpi} />)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">Notable Trends</h3>
            <div className="space-y-6">
                 {result.trends.map(trend => <InsightCard key={trend.title} {...trend} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>} />)}
            </div>
        </div>
        <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">Actionable Suggestions</h3>
            <div className="space-y-6">
                {result.suggestions.map(suggestion => <InsightCard key={suggestion.title} {...suggestion} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>} />)}
            </div>
        </div>
      </div>

       <div>
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Visualizations</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {result.chartSuggestions.map((suggestion, i) => (
                <ChartCard key={i} title={suggestion.title}>
                    {renderChart(suggestion, data)}
                </ChartCard>
            ))}
        </div>
      </div>
    </div>
  );
};
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

const BenchmarkChart = ({ data }) => {
  if (!data) return null;

  const chartData = [
    { name: 'CPU', score: data.cpuInfo.score, percentile: data.cpuInfo.percentile },
    { name: 'GPU', score: data.gpuInfo.score, percentile: data.gpuInfo.percentile },
    { name: 'RAM', score: data.ramInfo.score, percentile: data.ramInfo.percentile },
    { name: 'Storage', score: data.storageInfo.score, percentile: data.storageInfo.percentile },
  ];

  const getBarColor = (percentile) => {
    if (percentile >= 70) return '#22c55e'; // accent color
    if (percentile >= 50) return '#eab308'; // yellow
    return '#ef4444'; // red
  };

  return (
    <div className="bg-surface rounded-xl p-6 border border-surface/50">
      <h3 className="text-lg font-semibold text-text-primary mb-6">Component Performance</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#94a3b8', fontSize: 14 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={50}
          />
          <Bar dataKey="score" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.percentile)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {chartData.map((item, index) => (
          <div key={index} className="text-center">
            <p className="text-text-secondary text-sm">{item.name}</p>
            <p className="text-text-primary font-semibold">{item.score}</p>
            <p className={`text-sm font-medium ${
              item.percentile >= 70 ? 'text-accent' :
              item.percentile >= 50 ? 'text-yellow-400' : 'text-red-400'
            }`}>
              {item.percentile}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BenchmarkChart;
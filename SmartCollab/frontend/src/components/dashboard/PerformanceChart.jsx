/**
 * Composant PerformanceChart - Graphique de performance avec Tailwind CSS
 */

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ data }) => {
  const chartData = data || [
    { week: 'S1', completed: 12, planned: 15 },
    { week: 'S2', completed: 18, planned: 20 },
    { week: 'S3', completed: 22, planned: 25 },
    { week: 'S4', completed: 15, planned: 18 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Performance du Sprint</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="week" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '0.5rem'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="completed" 
            stroke="#10b981" 
            strokeWidth={3}
            name="Complétées" 
          />
          <Line 
            type="monotone" 
            dataKey="planned" 
            stroke="#3b82f6" 
            strokeWidth={3}
            name="Planifiées" 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
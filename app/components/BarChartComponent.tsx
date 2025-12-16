'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface BarChartComponentProps {
  data: any[];
  height?: string;
  title?: string;
  subtitle?: string;
  showLegend?: boolean;
  colors?: string[];
}

export default function BarChartComponent({
  data,
  height = '400px',
  title = 'Aid Distribution Overview',
  subtitle = 'Monthly aid distribution across regions',
  showLegend = true,
  colors = ['#2563eb', '#dc2626', '#16a34a', '#ca8a04', '#7c3aed', '#c2410c']
}: BarChartComponentProps) {
  // Get data keys for bars (excluding month/region)
  const dataKeys = Object.keys(data[0] || {}).filter(key =>
    key !== 'month' && key !== 'region' && key !== 'name'
  );

  const formatTooltipValue = (value: number | undefined, name: string | undefined) => {
    const displayName = name || 'Unknown';
    if (value === undefined) {
      return ['N/A', displayName];
    }
    if (displayName.toLowerCase().includes('aid')) {
      return [`$${value.toLocaleString()}`, displayName];
    }
    return [value.toLocaleString(), displayName];
  };

  const formatYAxisLabel = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return value.toString();
  };

  return (
    <div className="w-full">
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
      )}

      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey={data[0]?.month ? 'month' : data[0]?.region ? 'region' : 'name'}
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatYAxisLabel}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={formatTooltipValue}
            />
            {showLegend && <Legend />}

            {dataKeys.map((key, index) => (
              <Bar
                key={key}
                dataKey={key}
                fill={colors[index % colors.length]}
                radius={[4, 4, 0, 0]}
                name={key}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
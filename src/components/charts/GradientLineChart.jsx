import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Area, defs } from 'recharts';

export default function GradientLineChart({ data }) {
  return (
    <div className="w-full h-64 bg-white rounded-xl shadow-sm p-4 relative">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5575A5" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: '#6B7280' }}
            angle={-45}
            textAnchor="end"
            height={50}
          />
          <YAxis tick={{ fontSize: 10, fill: '#6B7280' }} />
          <Tooltip
            contentStyle={{ backgroundColor: 'white', borderRadius: '0.5rem', border: 'none' }}
            labelStyle={{ fontSize: '0.75rem', color: '#374151' }}
            itemStyle={{ fontSize: '0.75rem', color: '#374151' }}
          />
          <Area
            type="monotone"
            dataKey="close"
            stroke="none"
            fill="url(#lineGradient)"
          />
          <Line
            type="monotone"
            dataKey="close"
            stroke="#5575A5"
            strokeWidth={2}
            dot={false}
            name="Close Price"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

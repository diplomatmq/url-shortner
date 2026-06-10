import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Stats } from '../types';

interface AnalyticsChartsProps {
  analytics: Stats['analytics'];
}

const PASTEL_COLORS = ['#ffd6e8', '#d6e9ff', '#e8d6ff', '#d6ffe9', '#fff9d6', '#ffe9d6'];

function AnalyticsCharts({ analytics }: AnalyticsChartsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Переходы по дням</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={analytics.clicksByDate}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" tick={{ fill: '#4b5563' }} />
            <YAxis tick={{ fill: '#4b5563' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Bar dataKey="count" fill="#d6e9ff" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-2xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">По странам</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={analytics.clicksByCountry}
              dataKey="count"
              nameKey="country"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={(entry) => `${entry.country}: ${entry.count}`}
            >
              {analytics.clicksByCountry.map((_, index) => (
                <Cell key={`cell-${index}`} fill={PASTEL_COLORS[index % PASTEL_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-2xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">По браузерам</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={analytics.clicksByBrowser}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="browser" tick={{ fill: '#4b5563' }} />
            <YAxis tick={{ fill: '#4b5563' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Bar dataKey="count" fill="#e8d6ff" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-2xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">По операционным системам</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={analytics.clicksByOs}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="os" tick={{ fill: '#4b5563' }} />
            <YAxis tick={{ fill: '#4b5563' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Bar dataKey="count" fill="#d6ffe9" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsCharts;

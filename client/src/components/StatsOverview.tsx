import { Stats } from '../types';
import { formatDateLong } from '../utils/dateFormat';

interface StatsOverviewProps {
  stats: {
    totalClicks: number;
    createdAt: string;
    shortCode: string;
  };
}

function StatsOverview({ stats }: StatsOverviewProps) {

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-pastel-blue/30 p-6 rounded-2xl">
        <p className="text-gray-600 text-sm mb-1">Total Clicks</p>
        <p className="text-4xl font-bold text-gray-800">{stats.totalClicks}</p>
      </div>

      <div className="bg-pastel-purple/30 p-6 rounded-2xl">
        <p className="text-gray-600 text-sm mb-1">Created</p>
        <p className="text-lg font-semibold text-gray-800">{formatDateLong(stats.createdAt)}</p>
      </div>

      <div className="bg-pastel-green/30 p-6 rounded-2xl">
        <p className="text-gray-600 text-sm mb-1">Short Code</p>
        <p className="text-lg font-mono font-semibold text-gray-800">{stats.shortCode}</p>
      </div>
    </div>
  );
}

export default StatsOverview;

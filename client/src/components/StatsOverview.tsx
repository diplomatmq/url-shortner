import { Stats } from '../types';

interface StatsOverviewProps {
  stats: Stats;
}

function StatsOverview({ stats }: StatsOverviewProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-pastel-blue/30 p-6 rounded-2xl">
        <p className="text-gray-600 text-sm mb-1">Всего переходов</p>
        <p className="text-4xl font-bold text-gray-800">{stats.totalClicks}</p>
      </div>

      <div className="bg-pastel-purple/30 p-6 rounded-2xl">
        <p className="text-gray-600 text-sm mb-1">Создана</p>
        <p className="text-lg font-semibold text-gray-800">{formatDate(stats.createdAt)}</p>
      </div>

      <div className="bg-pastel-green/30 p-6 rounded-2xl">
        <p className="text-gray-600 text-sm mb-1">Короткий код</p>
        <p className="text-lg font-mono font-semibold text-gray-800">{stats.shortCode}</p>
      </div>
    </div>
  );
}

export default StatsOverview;

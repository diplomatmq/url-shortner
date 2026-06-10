import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { fetchStats } from '../store/slices/statsSlice';
import StatsOverview from '../components/StatsOverview';
import ClicksTable from '../components/ClicksTable';
import AnalyticsCharts from '../components/AnalyticsCharts';

function StatsPage() {
  const { statsCode } = useParams<{ statsCode: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, data } = useSelector((state: RootState) => state.stats);

  useEffect(() => {
    if (statsCode) {
      dispatch(fetchStats(statsCode));
    }
  }, [statsCode, dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse text-gray-700 text-xl">Загрузка статистики...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 max-w-md w-full text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Link to="/" className="text-gray-700 hover:text-gray-900 underline">
            Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="min-h-screen p-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-gray-700 hover:text-gray-900">
            ← Вернуться на главную
          </Link>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Статистика переходов</h1>
          <p className="text-gray-600 break-all mb-4">{data.originalUrl}</p>
          <StatsOverview stats={data} />
        </div>

        {data.totalClicks > 0 && (
          <>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Аналитика</h2>
              <AnalyticsCharts analytics={data.analytics} />
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">История переходов</h2>
              <ClicksTable clicks={data.clicks} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default StatsPage;

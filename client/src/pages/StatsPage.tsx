import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGetStatsQuery, useGetAnalyticsQuery } from '../services/api';
import StatsOverview from '../components/StatsOverview';
import ClicksTable from '../components/ClicksTable';
import AnalyticsCharts from '../components/AnalyticsCharts';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 50;

function StatsPage() {
  const { statsCode } = useParams<{ statsCode: string }>();
  const [page, setPage] = useState(1);
  const offset = (page - 1) * ITEMS_PER_PAGE;

  const { data: stats, isLoading: statsLoading, error: statsError } = useGetStatsQuery(
    { statsCode: statsCode!, limit: ITEMS_PER_PAGE, offset },
    { skip: !statsCode }
  );

  const { data: analytics, isLoading: analyticsLoading } = useGetAnalyticsQuery(
    statsCode!,
    { skip: !statsCode }
  );

  const loading = statsLoading || analyticsLoading;
  const error = statsError;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse text-gray-700 text-xl">Loading statistics...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Error Loading Statistics</h2>
          <p className="text-red-600 mb-6">
            {'data' in error && error.data && typeof error.data === 'object' && 'error' in error.data
              ? String(error.data.error)
              : 'Failed to load statistics'}
          </p>
          <Link 
            to="/" 
            className="inline-block bg-gradient-to-r from-pastel-purple to-pastel-blue text-gray-800 font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!stats || !analytics) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Data Available</h2>
          <p className="text-gray-600 mb-6">
            The requested statistics data was not found or is not available yet.
          </p>
          <Link 
            to="/" 
            className="inline-block bg-gradient-to-r from-pastel-purple to-pastel-blue text-gray-800 font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const totalPages = Math.ceil(stats.pagination.total / ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen p-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-gray-700 hover:text-gray-900">
            ← Back to Home
          </Link>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Click Statistics</h1>
          <p className="text-gray-600 break-all mb-4">{analytics.originalUrl}</p>
          <StatsOverview stats={analytics} />
        </div>

        {analytics.totalClicks > 0 ? (
          <>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Analytics</h2>
              <AnalyticsCharts analytics={analytics.analytics} />
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Click History ({stats.pagination.total} total)
              </h2>
              <ClicksTable clicks={stats.clicks} />
              
              {totalPages > 1 && (
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              )}
            </div>
          </>
        ) : (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 text-center">
            <div className="text-gray-600">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No Clicks Yet</h3>
              <p className="text-gray-600">
                This link hasn't been clicked yet. Share it to start collecting analytics!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatsPage;

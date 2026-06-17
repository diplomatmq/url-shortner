import { useState } from 'react';
import { useShortenUrlMutation } from '../store/slices/urlSlice';
import ResultCard from '../components/ResultCard';

function HomePage() {
  const [url, setUrl] = useState('');
  const [shortenUrl, { data: result, isLoading, error, reset }] = useShortenUrlMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      try {
        await shortenUrl(url).unwrap();
      } catch (err) {
        console.error('Failed to shorten URL:', err);
      }
    }
  };

  const handleReset = () => {
    setUrl('');
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-3">
            URL Shortener
          </h1>
          <p className="text-gray-600 text-lg">
            Shorten long URLs and get detailed click analytics
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
                  Enter URL to shorten
                </label>
                <input
                  type="url"
                  id="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com/very-long-url"
                  className="w-full px-4 py-3 rounded-xl border-2 border-pastel-purple focus:border-pastel-blue focus:outline-none transition-colors"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-100 text-red-700 px-4 py-3 rounded-xl">
                  {'data' in error && error.data && typeof error.data === 'object' && 'error' in error.data
                    ? String(error.data.error)
                    : 'Failed to shorten URL'}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-pastel-purple to-pastel-blue text-gray-800 font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Shortening...' : 'Shorten Link'}
              </button>
            </form>
          ) : (
            <div>
              <ResultCard result={result} />
              <button
                onClick={handleReset}
                className="w-full mt-6 bg-gradient-to-r from-pastel-pink to-pastel-peach text-gray-800 font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all"
              >
                Shorten Another Link
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;

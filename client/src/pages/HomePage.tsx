import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { createShortUrl, clearResult } from '../store/slices/urlSlice';
import ResultCard from '../components/ResultCard';

function HomePage() {
  const [url, setUrl] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, result } = useSelector((state: RootState) => state.url);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      dispatch(createShortUrl(url));
    }
  };

  const handleReset = () => {
    setUrl('');
    dispatch(clearResult());
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-3">
            URL Shortener
          </h1>
          <p className="text-gray-600 text-lg">
            Сократите длинные ссылки и получите подробную статистику переходов
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
                  Введите URL для сокращения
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
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pastel-purple to-pastel-blue text-gray-800 font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Сокращаем...' : 'Сократить ссылку'}
              </button>
            </form>
          ) : (
            <div>
              <ResultCard result={result} />
              <button
                onClick={handleReset}
                className="w-full mt-6 bg-gradient-to-r from-pastel-pink to-pastel-peach text-gray-800 font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all"
              >
                Сократить ещё одну ссылку
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;

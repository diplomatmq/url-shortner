import { useState } from 'react';

interface ResultCardProps {
  result: {
    originalUrl: string;
    shortUrl: string;
    statsUrl: string;
  };
}

function ResultCard({ result }: ResultCardProps) {
  const [copied, setCopied] = useState<'short' | 'stats' | null>(null);

  const copyToClipboard = async (text: string, type: 'short' | 'stats') => {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-pastel-green/30 p-4 rounded-xl">
        <p className="text-sm text-gray-600 mb-1">Исходная ссылка:</p>
        <p className="text-gray-800 break-all">{result.originalUrl}</p>
      </div>

      <div className="bg-pastel-blue/30 p-4 rounded-xl">
        <p className="text-sm text-gray-600 mb-2">Короткая ссылка (для шаринга):</p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={result.shortUrl}
            readOnly
            className="flex-1 px-3 py-2 bg-white rounded-lg border border-gray-200"
          />
          <button
            onClick={() => copyToClipboard(result.shortUrl, 'short')}
            className="px-4 py-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            {copied === 'short' ? '✓' : 'Копировать'}
          </button>
        </div>
      </div>

      <div className="bg-pastel-purple/30 p-4 rounded-xl">
        <p className="text-sm text-gray-600 mb-2">Ссылка для просмотра статистики:</p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={result.statsUrl}
            readOnly
            className="flex-1 px-3 py-2 bg-white rounded-lg border border-gray-200"
          />
          <button
            onClick={() => copyToClipboard(result.statsUrl, 'stats')}
            className="px-4 py-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            {copied === 'stats' ? '✓' : 'Копировать'}
          </button>
        </div>
        <a
          href={result.statsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-2 text-sm text-gray-700 hover:text-gray-900 underline"
        >
          Перейти к статистике →
        </a>
      </div>
    </div>
  );
}

export default ResultCard;

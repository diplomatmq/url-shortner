import { Click } from '../types';

interface ClicksTableProps {
  clicks: Click[];
}

function ClicksTable({ clicks }: ClicksTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ru-RU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left py-3 px-4 text-gray-700 font-semibold">Дата и время</th>
            <th className="text-left py-3 px-4 text-gray-700 font-semibold">IP адрес</th>
            <th className="text-left py-3 px-4 text-gray-700 font-semibold">Регион</th>
            <th className="text-left py-3 px-4 text-gray-700 font-semibold">Браузер</th>
            <th className="text-left py-3 px-4 text-gray-700 font-semibold">ОС</th>
            <th className="text-left py-3 px-4 text-gray-700 font-semibold">Устройство</th>
          </tr>
        </thead>
        <tbody>
          {clicks.map((click) => (
            <tr key={click.id} className="border-b border-gray-100 hover:bg-gray-50/50">
              <td className="py-3 px-4 text-gray-700">{formatDate(click.clickedAt)}</td>
              <td className="py-3 px-4 text-gray-700 font-mono text-sm">{click.ip}</td>
              <td className="py-3 px-4 text-gray-700">
                {click.city && click.country
                  ? `${click.city}, ${click.country}`
                  : click.country || 'Неизвестно'}
              </td>
              <td className="py-3 px-4 text-gray-700">
                {click.browser
                  ? `${click.browser} ${click.browserVersion || ''}`
                  : 'Неизвестно'}
              </td>
              <td className="py-3 px-4 text-gray-700">{click.os || 'Неизвестно'}</td>
              <td className="py-3 px-4 text-gray-700">{click.device || 'Неизвестно'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ClicksTable;

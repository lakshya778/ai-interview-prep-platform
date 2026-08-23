import { useEffect, useState } from 'react';
import api from '../api/axios';
import Spinner from '../components/Spinner';

export default function History() {
  const [history, setHistory] = useState(null);

  useEffect(() => {
    api.get('/mock-interview/history').then((res) => setHistory(res.data));
  }, []);

  if (!history) return <Spinner />;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6 space-y-4">
      <h1 className="text-3xl font-bold">Interview History</h1>

      {history.length === 0 && (
        <div className="text-center text-gray-500 py-10 bg-white dark:bg-gray-800 rounded-xl">
          No attempts yet — go practice a mock interview!
        </div>
      )}

      <div className="space-y-3">
        {history.map((h) => (
          <div key={h._id} className="bg-white dark:bg-gray-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {h.question?.category} · {h.question?.subTopic}
                </p>
                <h3 className="font-medium">{h.question?.questionText}</h3>
              </div>
              <span className={`text-lg font-bold ${h.score >= 7 ? 'text-green-600 dark:text-green-400' : h.score >= 4 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
                {h.score}/10
              </span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">{h.userAnswer}</p>
            <p className="text-xs text-gray-500">{new Date(h.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
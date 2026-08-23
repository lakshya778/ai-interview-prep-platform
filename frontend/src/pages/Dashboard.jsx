import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/axios';
import Spinner from '../components/Spinner';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/analytics/dashboard').then((res) => setData(res.data));
  }, []);

  if (!data) return <Spinner />;

  const pieData = data.dsa.topicBreakdown.map((t) => ({ name: t._id, value: t.count }));
  const weakTopics = [...(data.mockInterview.topicBreakdown || [])].sort((a, b) => a.avgScore - b.avgScore);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-8 space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="DSA Solved" value={`${data.dsa.solved}/${data.dsa.total}`} />
        <StatCard label="Mock Interviews" value={data.mockInterview.totalAttempts} />
        <StatCard label="Avg Score" value={`${data.mockInterview.avgScore}/10`} />
        <StatCard label="Topics Covered" value={data.dsa.topicBreakdown.length} />
        <StatCard label="Current Streak" value={`🔥 ${data.streak} day${data.streak !== 1 ? 's' : ''}`} />
      </div>

      {pieData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">DSA Topics Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {weakTopics.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Weak Areas (Interview Topics)</h2>
          <div className="space-y-2">
            {weakTopics.map((t) => (
              <div key={t.topic} className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 rounded-lg px-4 py-2">
                <span className="text-sm">{t.topic} <span className="text-gray-500 dark:text-gray-400">({t.attempts} attempt{t.attempts > 1 ? 's' : ''})</span></span>
                <span className={`text-sm font-bold ${t.avgScore >= 7 ? 'text-green-600 dark:text-green-400' : t.avgScore >= 4 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
                  {t.avgScore}/10
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
      <p className="text-gray-500 dark:text-gray-400 text-sm">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
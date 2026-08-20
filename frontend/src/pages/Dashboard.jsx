import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import client from '../api/axios';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    client.get('/analytics/dashboard')
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <p className="text-red-400">Error: {error}</p>
    </div>
  );

  if (!data) return (
    <div className="min-h-screen bg-gray-900 text-white p-8 flex items-center justify-center">
      <p className="text-gray-400">Loading...</p>
    </div>
  );

  const pieData = data.dsa.topicBreakdown.map((t) => ({
    name: t._id,
    value: t.count
  }));

  const lineData = data.mockInterview.scoreHistory?.map((s, i) => ({
    attempt: `#${i + 1}`,
    score: s.score
  })) || [];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="DSA Solved" value={`${data.dsa.solved}/${data.dsa.total}`} color="text-green-400" />
        <StatCard label="Mock Interviews" value={data.mockInterview.totalAttempts} color="text-blue-400" />
        <StatCard label="Avg Score" value={`${data.mockInterview.avgScore}/10`} color="text-purple-400" />
        <StatCard label="Topics Covered" value={data.dsa.topicBreakdown.length} color="text-yellow-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        {pieData.length > 0 && (
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">DSA Topics Breakdown</h2>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Line Chart */}
        {lineData.length > 0 ? (
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Score Progression</h2>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="attempt" stroke="#9ca3af" />
                <YAxis domain={[0, 10]} stroke="#9ca3af" />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="bg-gray-800 rounded-xl p-6 flex items-center justify-center">
            <p className="text-gray-500 text-sm">Complete mock interviews to see score progression</p>
          </div>
        )}
      </div>

      {/* Weak Areas */}
      {data.weakAreas?.length > 0 && (
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Weak Areas</h2>
          <div className="flex flex-wrap gap-2">
            {data.weakAreas.map((area, i) => (
              <span key={i} className="px-3 py-1 bg-red-900/50 text-red-300 rounded-full text-sm">
                {area}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <p className="text-gray-400 text-sm">{label}</p>
      <p className={`text-2xl font-bold ${color || 'text-white'}`}>{value}</p>
    </div>
  );
}
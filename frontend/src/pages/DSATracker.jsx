import { useEffect, useState } from 'react';
import client from '../api/axios';

const TOPICS = [
  'All', 'Arrays', 'Strings', 'Two Pointers', 'Sliding Window',
  'Stack', 'Queue', 'Linked List', 'Trees', 'Graphs',
  'DP', 'Greedy', 'Binary Search', 'Heap', 'Backtracking',
];

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];
const STATUSES = ['All', 'Solved', 'Unsolved', 'Revisit'];

const STATUS_COLORS = {
  Solved: 'bg-green-600',
  Unsolved: 'bg-gray-600',
  Revisit: 'bg-yellow-600',
};

export default function DSATracker() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [topic, setTopic] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [notesModal, setNotesModal] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProblem, setNewProblem] = useState({ title: '', topic: '', difficulty: 'Easy', problemUrl: '' });

  const fetchQuestions = async () => {
    try {
      const res = await client.get('/dsa');
      const data = res.data.map((q) => ({ ...q, userStatus: q.userStatus || 'Unsolved' }));
      setQuestions(data);
    } catch (err) {
      console.error('Error fetching questions:', err);
    } finally {
      setLoading(false);
    }
  };

 // eslint-disable-next-line react-hooks/set-state-in-effect
useEffect(() => { fetchQuestions(); }, []);

  const handleAddProblem = async (e) => {
    e.preventDefault();
    try {
      await client.post('/dsa', newProblem);
      setNewProblem({ title: '', topic: '', difficulty: 'Easy', problemUrl: '' });
      setShowAddForm(false);
      fetchQuestions();
    } catch (err) {
      console.error('Add failed:', err);
    }
  };

  const filtered = questions.filter((q) => {
    const matchesTopic = topic === 'All' || q.topic === topic;
    const matchesDifficulty = difficulty === 'All' || q.difficulty === difficulty;
    const matchesStatus = status === 'All' || (q.userStatus || 'Unsolved') === status;
    const matchesSearch = !search || q.title?.toLowerCase().includes(search.toLowerCase());
    return matchesTopic && matchesDifficulty && matchesStatus && matchesSearch;
  });

  const toggleStatus = async (q, newStatus) => {
    try {
      await client.put(`/dsa/${q._id}`, { status: newStatus });
      setQuestions((prev) => prev.map((item) => item._id === q._id ? { ...item, userStatus: newStatus } : item));
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  const saveNotes = async () => {
    try {
      await client.put(`/dsa/${notesModal.question._id}`, {
        status: notesModal.question.userStatus || 'Unsolved',
        notes: notesModal.notes,
      });
      setQuestions((prev) => prev.map((item) => item._id === notesModal.question._id ? { ...item, notes: notesModal.notes } : item));
      setNotesModal(null);
    } catch (err) {
      console.error('Notes save failed:', err);
    }
  };

  const solved = questions.filter((q) => (q.userStatus || '').toLowerCase() === 'solved').length;
  const total = questions.length;

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }
    return (
    <div className="min-h-screen bg-gray-900 text-white p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">DSA Tracker</h1>
        <div className="bg-gray-800 rounded-xl px-4 py-2 text-sm">
          <span className="text-green-400 font-bold">{solved}</span>
          <span className="text-gray-400"> / {total} Solved</span>
        </div>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full transition-all"
          style={{ width: `${total ? (solved / total) * 100 : 0}%` }}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm outline-none border border-gray-700 focus:border-blue-500"
        />
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm border border-gray-700">
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm border border-gray-700">
          {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm border border-gray-700">
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button onClick={() => setShowAddForm(!showAddForm)} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium">
          {showAddForm ? 'Cancel' : '+ Add Problem'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddProblem} className="bg-gray-800 rounded-xl p-4 flex flex-wrap gap-3">
          <input placeholder="Title" value={newProblem.title} onChange={(e) => setNewProblem({ ...newProblem, title: e.target.value })} className="bg-gray-700 px-3 py-2 rounded text-sm flex-1 min-w-[150px]" required />
          <input placeholder="Topic" value={newProblem.topic} onChange={(e) => setNewProblem({ ...newProblem, topic: e.target.value })} className="bg-gray-700 px-3 py-2 rounded text-sm flex-1 min-w-[120px]" required />
          <select value={newProblem.difficulty} onChange={(e) => setNewProblem({ ...newProblem, difficulty: e.target.value })} className="bg-gray-700 px-3 py-2 rounded text-sm">
            <option>Easy</option><option>Medium</option><option>Hard</option>
          </select>
          <input placeholder="Link (optional)" value={newProblem.problemUrl} onChange={(e) => setNewProblem({ ...newProblem, problemUrl: e.target.value })} className="bg-gray-700 px-3 py-2 rounded text-sm flex-1 min-w-[150px]" />
          <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm font-medium">Save</button>
        </form>
      )}
            <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-700 text-gray-300">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Topic</th>
              <th className="px-4 py-3 text-left">Difficulty</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((q, i) => (
              <tr key={q._id} className="border-t border-gray-700 hover:bg-gray-700">
                <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                <td className="px-4 py-3">
                  <a href={q.problemUrl} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                    {q.title}
                  </a>
                </td>
                <td className="px-4 py-3 text-gray-300">{q.topic || '-'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${q.difficulty === 'Easy' ? 'bg-green-900 text-green-300' : q.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-300' : 'bg-red-900 text-red-300'}`}>
                    {q.difficulty || 'N/A'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${STATUS_COLORS[q.userStatus] || 'bg-gray-600'}`}>
                    {q.userStatus || 'Unsolved'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {['Solved', 'Revisit', 'Unsolved'].map((s) => (
                      <button
                        key={s}
                        onClick={() => toggleStatus(q, s)}
                        className={`px-2 py-0.5 rounded text-xs transition-colors ${q.userStatus === s ? `${STATUS_COLORS[s]} text-white` : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                      >
                        {s}
                      </button>
                    ))}
                    <button
                      onClick={() => setNotesModal({ question: q, notes: q.notes || '' })}
                      className="px-2 py-0.5 rounded text-xs bg-gray-700 text-gray-300 hover:bg-gray-600"
                    >
                      Notes
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center text-gray-500 py-10">No questions found</div>
        )}
      </div>
            {notesModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md space-y-4">
            <h3 className="text-lg font-semibold">{notesModal.question.title}</h3>
            <textarea
              value={notesModal.notes}
              onChange={(e) => setNotesModal((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Add your notes here..."
              rows={5}
              className="w-full bg-gray-700 text-white rounded-lg p-3 text-sm outline-none border border-gray-600 focus:border-blue-500 resize-none"
            />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setNotesModal(null)} className="px-4 py-2 bg-gray-700 rounded-lg text-sm hover:bg-gray-600">
                Cancel
              </button>
              <button onClick={saveNotes} className="px-4 py-2 bg-blue-600 rounded-lg text-sm hover:bg-blue-700">
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
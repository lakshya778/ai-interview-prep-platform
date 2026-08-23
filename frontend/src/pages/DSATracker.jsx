import { useEffect, useState } from 'react';
import client from '../api/axios';
import Spinner from '../components/Spinner';

const DIFFICULTY_COLORS = {
  Easy: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  Hard: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
};

export default function DSATracker() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [notesModal, setNotesModal] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProblem, setNewProblem] = useState({ title: '', topic: '', difficulty: 'Easy', problemUrl: '' });
  const [collapsedTopics, setCollapsedTopics] = useState({});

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

  const toggleSolved = async (q) => {
    const newStatus = q.userStatus === 'Solved' ? 'Unsolved' : 'Solved';
    try {
      await client.put(`/dsa/${q._id}`, { status: newStatus });
      setQuestions((prev) => prev.map((item) => item._id === q._id ? { ...item, userStatus: newStatus } : item));
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  const deleteProblem = async (id) => {
    if (!window.confirm('Delete this problem?')) return;
    try {
      await client.delete(`/dsa/${id}`);
      setQuestions((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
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

  const toggleTopicCollapse = (topic) => {
    setCollapsedTopics((prev) => ({ ...prev, [topic]: !prev[topic] }));
  };

  const filtered = questions.filter((q) => !search || q.title?.toLowerCase().includes(search.toLowerCase()));

  const grouped = filtered.reduce((acc, q) => {
    const t = q.topic || 'Other';
    if (!acc[t]) acc[t] = [];
    acc[t].push(q);
    return acc;
  }, {});

  const solved = questions.filter((q) => q.userStatus === 'Solved').length;
  const total = questions.length;

  if (loading) return <Spinner />;
    return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">DSA Tracker</h1>
        <div className="bg-white dark:bg-gray-800 rounded-xl px-4 py-2 text-sm">
          <span className="text-green-600 dark:text-green-400 font-bold">{solved}</span>
          <span className="text-gray-500 dark:text-gray-400"> / {total} Solved</span>
        </div>
      </div>

      <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2">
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
          className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-2 rounded-lg text-sm outline-none border border-gray-300 dark:border-gray-700 focus:border-blue-500 flex-1 min-w-[200px]"
        />
        <button onClick={() => setShowAddForm(!showAddForm)} className="no-print bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium text-white">
        {showAddForm ? 'Cancel' : '+ Add Problem'}
        </button>
        <button onClick={() => window.print()} className="no-print bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium">
        🖨️ Export / Print
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddProblem} className="bg-white dark:bg-gray-800 rounded-xl p-4 flex flex-wrap gap-3">
          <input placeholder="Title" value={newProblem.title} onChange={(e) => setNewProblem({ ...newProblem, title: e.target.value })} className="bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded text-sm flex-1 min-w-[150px]" required />
          <input placeholder="Topic" value={newProblem.topic} onChange={(e) => setNewProblem({ ...newProblem, topic: e.target.value })} className="bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded text-sm flex-1 min-w-[120px]" required />
          <select value={newProblem.difficulty} onChange={(e) => setNewProblem({ ...newProblem, difficulty: e.target.value })} className="bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded text-sm">
            <option>Easy</option><option>Medium</option><option>Hard</option>
          </select>
          <input placeholder="Link (optional)" value={newProblem.problemUrl} onChange={(e) => setNewProblem({ ...newProblem, problemUrl: e.target.value })} className="bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded text-sm flex-1 min-w-[150px]" />
          <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm font-medium text-white">Save</button>
        </form>
      )}
            <div className="space-y-4">
        {Object.keys(grouped).length === 0 && (
          <div className="text-center text-gray-500 py-10 bg-white dark:bg-gray-800 rounded-xl">No questions found</div>
        )}

        {Object.entries(grouped).map(([topic, items]) => {
          const topicSolved = items.filter((q) => q.userStatus === 'Solved').length;
          const isCollapsed = collapsedTopics[topic];

          return (
            <div key={topic} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleTopicCollapse(topic)}
                className="w-full flex items-center justify-between px-4 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                <div className="flex items-center gap-2">
                  <span className={`transition-transform ${isCollapsed ? '-rotate-90' : ''}`}>▾</span>
                  <span className="font-semibold">{topic}</span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{topicSolved} / {items.length} solved</span>
              </button>

              {!isCollapsed && (
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                    <tr>
                      <th className="px-4 py-2 text-left w-10">✓</th>
                      <th className="px-4 py-2 text-left">Problem</th>
                      <th className="px-4 py-2 text-left">Difficulty</th>
                      <th className="px-4 py-2 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((q) => (
                      <tr
                        key={q._id}
                        className={`border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 ${q.userStatus !== 'Solved' ? 'print:hidden' : ''}`}
                      >
                        <td className="px-4 py-2">
                          <input
                            type="checkbox"
                            checked={q.userStatus === 'Solved'}
                            onChange={() => toggleSolved(q)}
                            className="w-4 h-4 accent-green-500 cursor-pointer"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <a href={q.problemUrl} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                            {q.title}
                          </a>
                        </td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${DIFFICULTY_COLORS[q.difficulty] || 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
                            {q.difficulty || 'N/A'}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex gap-1">
                            <button
                              onClick={() => setNotesModal({ question: q, notes: q.notes || '' })}
                              className="px-2 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                            >
                              Notes
                            </button>
                            <button
                              onClick={() => deleteProblem(q._id)}
                              className="px-2 py-0.5 rounded text-xs bg-red-100 dark:bg-red-700 text-red-700 dark:text-red-100 hover:bg-red-200 dark:hover:bg-red-600"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          );
        })}
      </div>

      {notesModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md space-y-4">
            <h3 className="text-lg font-semibold">{notesModal.question.title}</h3>
            <textarea
              value={notesModal.notes}
              onChange={(e) => setNotesModal((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Add your notes here..."
              rows={5}
              className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg p-3 text-sm outline-none border border-gray-300 dark:border-gray-600 focus:border-blue-500 resize-none"
            />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setNotesModal(null)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm hover:bg-gray-300 dark:hover:bg-gray-600">
                Cancel
              </button>
              <button onClick={saveNotes} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm text-white">
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
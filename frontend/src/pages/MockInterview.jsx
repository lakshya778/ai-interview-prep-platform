import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function MockInterview() {
  const [questions, setQuestions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/questions').then((res) => setQuestions(res.data));
  }, []);

  const pickQuestion = (q) => {
    setSelected(q);
    setAnswer('');
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/mock-interview/submit', {
        questionId: selected._id,
        userAnswer: answer,
      });
      setResult(data);
    } catch (err) {
      console.error('Submit failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex gap-6">
      {/* Question list */}
      <div className="w-1/3 bg-gray-800 rounded-xl p-4 space-y-2 max-h-[85vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-2">Questions</h2>
        {questions.map((q) => (
          <button
            key={q._id}
            onClick={() => pickQuestion(q)}
            className={`w-full text-left px-3 py-2 rounded text-sm ${selected?._id === q._id ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            <span className="block text-xs text-gray-300">{q.category} · {q.subTopic}</span>
            {q.questionText}
          </button>
        ))}
        {questions.length === 0 && <p className="text-gray-500 text-sm">No questions yet.</p>}
      </div>

      {/* Answer area */}
      <div className="flex-1 space-y-4">
        {!selected ? (
          <p className="text-gray-400">Select a question to begin.</p>
        ) : (
          <>
            <div className="bg-gray-800 rounded-xl p-4">
              <p className="text-sm text-gray-400 mb-1">{selected.category} · {selected.subTopic} · {selected.difficulty}</p>
              <h2 className="text-xl font-semibold">{selected.questionText}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here..."
                rows={6}
                className="w-full bg-gray-800 rounded-xl p-4 text-sm outline-none border border-gray-700 focus:border-blue-500"
                required
              />
              <button disabled={loading} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-5 py-2 rounded-lg text-sm font-medium">
                {loading ? 'Evaluating...' : 'Submit Answer'}
              </button>
            </form>

            {result && (
              <div className="bg-gray-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-400">{result.score}/10</span>
                  <span className="text-gray-400 text-sm">AI Score</span>
                </div>
                <div>
                  <p className="text-green-400 text-sm font-medium">Strengths</p>
                  <ul className="text-sm text-gray-300 list-disc list-inside">
                    {result.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-yellow-400 text-sm font-medium">Weaknesses</p>
                  <ul className="text-sm text-gray-300 list-disc list-inside">
                    {result.weaknesses?.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-blue-400 text-sm font-medium">Model Answer</p>
                  <p className="text-sm text-gray-300">{result.modelAnswer}</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
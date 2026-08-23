import { useEffect, useRef, useState } from 'react';
import api from '../api/axios';

export default function MockInterview() {
  const [questions, setQuestions] = useState([]);
  const [category, setCategory] = useState('All');
  const [subTopic, setSubTopic] = useState('All');
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    api.get('/questions').then((res) => setQuestions(res.data));
  }, []);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setAnswer((prev) => (prev ? prev + ' ' : '') + transcript);
    };

    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Voice input is not supported in this browser. Try Chrome.');
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const categories = ['All', ...new Set(questions.map((q) => q.category))];
  const subTopics = ['All', ...new Set(
    questions.filter((q) => category === 'All' || q.category === category).map((q) => q.subTopic)
  )];

  const filtered = questions.filter((q) => {
    const matchCategory = category === 'All' || q.category === category;
    const matchSubTopic = subTopic === 'All' || q.subTopic === subTopic;
    return matchCategory && matchSubTopic;
  });

  const pickQuestion = (q) => {
    setSelected(q);
    setAnswer('');
    setResult(null);
  };

  const pickRandomQuestion = () => {
    if (filtered.length === 0) return;
    const randomIndex = Math.floor(Math.random() * filtered.length);
    pickQuestion(filtered[randomIndex]);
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
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6 flex gap-6">
      <div className="w-1/3 bg-white dark:bg-gray-800 rounded-xl p-4 space-y-3 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Questions</h2>
          <button
            onClick={pickRandomQuestion}
            title="Surprise me"
            className="text-xs bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded-lg font-medium text-white"
          >
            🎲 Random
          </button>
        </div>

        <div className="flex gap-2">
          <select
            value={category}
            onChange={(e) => { setCategory(e.target.value); setSubTopic('All'); }}
            className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2 py-1.5 rounded text-xs flex-1"
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select
            value={subTopic}
            onChange={(e) => setSubTopic(e.target.value)}
            className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2 py-1.5 rounded text-xs flex-1"
          >
            {subTopics.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          {filtered.map((q) => (
            <button
              key={q._id}
              onClick={() => pickQuestion(q)}
              className={`w-full text-left px-3 py-2 rounded text-sm ${selected?._id === q._id ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
            >
              <span className="block text-xs text-gray-500 dark:text-gray-300">{q.category} · {q.subTopic}</span>
              {q.questionText}
            </button>
          ))}
          {filtered.length === 0 && <p className="text-gray-500 text-sm">No questions found.</p>}
        </div>
      </div>

      <div className="flex-1 space-y-4">
        {!selected ? (
          <p className="text-gray-500 dark:text-gray-400">Select a question to begin.</p>
        ) : (
          <>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{selected.category} · {selected.subTopic} · {selected.difficulty}</p>
              <h2 className="text-xl font-semibold">{selected.questionText}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative">
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer here, or use the mic..."
                  rows={6}
                  className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl p-4 pr-14 text-sm outline-none border border-gray-300 dark:border-gray-700 focus:border-blue-500"
                  required
                />
                <button
                  type="button"
                  onClick={toggleListening}
                  title={isListening ? 'Stop recording' : 'Start voice input'}
                  className={`absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-lg ${isListening ? 'bg-red-600 animate-pulse text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                >
                  🎤
                </button>
              </div>
              <button disabled={loading} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-5 py-2 rounded-lg text-sm font-medium text-white">
                {loading ? 'Evaluating...' : 'Submit Answer'}
              </button>
            </form>

            {result && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.score}/10</span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">AI Score</span>
                </div>
                <div>
                  <p className="text-green-600 dark:text-green-400 text-sm font-medium">Strengths</p>
                  <ul className="text-sm text-gray-700 dark:text-gray-300 list-disc list-inside">
                    {result.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-yellow-600 dark:text-yellow-400 text-sm font-medium">Weaknesses</p>
                  <ul className="text-sm text-gray-700 dark:text-gray-300 list-disc list-inside">
                    {result.weaknesses?.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">Model Answer</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{result.modelAnswer}</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
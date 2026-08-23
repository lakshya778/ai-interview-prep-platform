import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <nav className="flex items-center justify-between px-8 py-5">
        <span className="font-bold text-xl">InterviewPrep</span>
        <div className="flex gap-3">
          <Link to="/login" className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">Login</Link>
          <Link to="/register" className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Get Started</Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto text-center pt-24 px-6">
        <h1 className="text-5xl font-bold leading-tight">
          Ace Your Next <span className="text-blue-600 dark:text-blue-400">Tech Interview</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg mt-6">
          Track your DSA progress, practice with AI-evaluated mock interviews,
          and get real feedback — all in one place.
        </p>
        <div className="flex gap-4 justify-center mt-8">
          <Link to="/register" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
            Start Free
          </Link>
          <Link to="/login" className="px-6 py-3 border border-gray-300 dark:border-gray-700 hover:border-gray-500 rounded-lg font-medium">
            Login
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mt-24 px-6 pb-24">
        <FeatureCard title="DSA Tracker" desc="Track problems by topic, difficulty, and status. Add notes for revision." />
        <FeatureCard title="AI Mock Interviews" desc="Get real-time scoring, strengths, weaknesses, and model answers powered by AI." />
        <FeatureCard title="Progress Analytics" desc="Visual breakdown of your DSA topics and interview performance over time." />
      </div>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{desc}</p>
    </div>
  );
}
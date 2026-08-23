import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/dsa', label: 'DSA' },
    { to: '/mock-interview', label: 'Interview' },
    { to: '/history', label: 'History' },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 px-4 sm:px-6 py-3 flex items-center justify-between flex-wrap gap-2">
      <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
        <span className="font-bold text-lg text-gray-900 dark:text-white">InterviewPrep</span>
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`text-sm ${
              location.pathname === l.to
                ? 'text-blue-600 dark:text-blue-400 font-medium'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button onClick={toggleTheme} title="Toggle theme" className="text-lg px-2">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button
          onClick={handleLogout}
          className="text-sm bg-red-700 hover:bg-red-600 px-3 py-1.5 rounded text-white"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/dsa', label: 'DSA Tracker' },
    { to: '/mock-interview', label: 'Mock Interview' },
  ];

  return (
    <nav className="bg-gray-800 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <span className="font-bold text-lg text-white">InterviewPrep</span>
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`text-sm ${location.pathname === l.to ? 'text-blue-400 font-medium' : 'text-gray-300 hover:text-white'}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <button onClick={handleLogout} className="text-sm bg-red-700 hover:bg-red-600 px-3 py-1.5 rounded">
        Logout
      </button>
    </nav>
  );
}
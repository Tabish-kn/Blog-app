import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight text-indigo-600">DevBlog</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-600 hover:text-gray-900">Feed</Link>
          {isAuthenticated ? (
            <>
              <Link to="/create" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">Write Post</Link>
              <button onClick={() => { logout(); navigate('/'); }} className="text-gray-600 hover:text-red-600 text-sm font-medium">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Sign In</Link>
              <Link to="/register" className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
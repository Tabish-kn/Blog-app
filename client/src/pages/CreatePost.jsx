import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [validationError, setValidationError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { token, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setValidationError('Both Title and Content body fields are required.');
      return;
    }

    setLoading(true);
    setValidationError('');
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/posts`, 
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/');
    } catch (err) {
      setValidationError(err.response?.data?.message || 'Error processing your post.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border rounded-xl p-8 shadow-sm">
      <h1 className="text-2xl font-bold mb-6">Compose New Entry</h1>
      {validationError && <div className="mb-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm">{validationError}</div>}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Enter post title..."/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content Body</label>
          <textarea rows="8" value={content} onChange={(e) => setContent(e.target.value)} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none resize-none" placeholder="Draft your content insights..."/>
        </div>
        <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white font-medium py-2.5 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50">
          {loading ? 'Publishing...' : 'Publish Post'}
        </button>
      </form>
    </div>
  );
}
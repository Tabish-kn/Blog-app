import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/posts/${id}`)
      .then(res => setPost(res.data))
      .catch(() => setError('Target document failed to resolve.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-12 text-gray-500">Resolving target parameters...</div>;
  if (error) return <div className="text-red-500 text-center py-12">{error}</div>;

  return (
    <article className="bg-white border rounded-xl p-8 md:p-12 shadow-sm">
      <Link to="/" className="text-xs text-indigo-600 font-semibold hover:underline block mb-6">← Back to Feed</Link>
      <header className="mb-8 border-b pb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-gray-900">{post.title}</h1>
        <div className="text-sm text-gray-500">
          Authored by <span className="font-semibold text-gray-800">{post.author?.name || 'Anonymous'}</span> • Published {new Date(post.createdAt).toLocaleDateString()}
        </div>
      </header>
      <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
        {post.content}
      </div>
    </article>
  );
}
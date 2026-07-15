import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const previewText = post.content.substring(0, 180) + '...';
  
  return (
    <article className="bg-white border rounded-xl p-6 transition-shadow hover:shadow-md flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold mb-2 text-gray-900 hover:text-indigo-600">
          <Link to={`/blogs/${post._id}`}>{post.title}</Link>
        </h2>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{previewText}</p>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-4 mt-2">
        <div>
          By <span className="font-semibold text-gray-700">{post.author?.name || 'Anonymous'}</span> • {new Date(post.createdAt).toLocaleDateString()}
        </div>
        <Link to={`/blogs/${post._id}`} className="text-indigo-600 font-semibold hover:underline">Read More →</Link>
      </div>
    </article>
  );
}
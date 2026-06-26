import { Link } from 'react-router-dom';

// Deterministic color assignment based on tag string hash
const TAG_COLORS = [
  'bg-purple-100 text-purple-700',
  'bg-green-100 text-green-700',
  'bg-blue-100 text-blue-700',
  'bg-orange-100 text-orange-700',
  'bg-teal-100 text-teal-700',
  'bg-yellow-100 text-yellow-700',
  'bg-pink-100 text-pink-700',
  'bg-indigo-100 text-indigo-700',
  'bg-red-100 text-red-700',
  'bg-cyan-100 text-cyan-700',
];

const getTagColor = (tag) => {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = tag.charCodeAt(i) + ((hash << 5) - hash);
  }
  return TAG_COLORS[Math.abs(hash) % TAG_COLORS.length];
};

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const getInitials = (name) =>
  name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

// Fallback Unsplash images (used when no coverImage is provided)
const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80',
  'https://images.unsplash.com/photo-1542435503-956c469947f6?w=600&q=80',
  'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80',
  'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80',
  'https://images.unsplash.com/photo-1527139677200-22e05e54f1c1?w=600&q=80',
  'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=600&q=80',
];

const getFallback = (id = '') => {
  const index = id.charCodeAt(id.length - 1) % FALLBACK_IMAGES.length;
  return FALLBACK_IMAGES[index] || FALLBACK_IMAGES[0];
};

const PostCard = ({ post }) => {
  const fallback = getFallback(post._id);

  return (
    <Link to={`/post/${post._id}`} className="group block h-full">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col border border-gray-100">

        {/* Cover Image */}
        <div className="aspect-[16/10] overflow-hidden bg-gray-100 flex-shrink-0">
          <img
            src={post.coverImage || fallback}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            onError={(e) => { e.target.onerror = null; e.target.src = fallback; }}
            loading="lazy"
          />
        </div>

        {/* Card Body */}
        <div className="p-5 flex flex-col flex-1">
          {/* Author + Date row */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center text-white text-xs font-semibold overflow-hidden flex-shrink-0">
              {post.author?.avatar
                ? <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
                : getInitials(post.author?.name)
              }
            </div>
            <span className="text-xs font-medium text-gray-700 truncate">{post.author?.name}</span>
            <span className="text-gray-200 text-xs">·</span>
            <span className="text-xs text-gray-400 whitespace-nowrap">{formatDate(post.createdAt)}</span>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-gray-900 text-[15px] leading-snug mb-2 line-clamp-2 group-hover:text-gray-600 transition-colors duration-200">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1 mb-4">
            {post.excerpt}
          </p>

          {/* Tags */}
          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${getTagColor(tag)}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
};

export default PostCard;

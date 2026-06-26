import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPostById, deletePost } from '../api/postApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

/* ── helpers ────────────────────────────────────────────────── */
const TAG_COLORS = [
  'bg-purple-100 text-purple-700',
  'bg-green-100 text-green-700',
  'bg-blue-100 text-blue-700',
  'bg-orange-100 text-orange-700',
  'bg-teal-100 text-teal-700',
  'bg-pink-100 text-pink-700',
  'bg-indigo-100 text-indigo-700',
  'bg-red-100 text-red-700',
];
const getTagColor = (tag) => {
  let h = 0;
  for (let i = 0; i < tag.length; i++) h = tag.charCodeAt(i) + ((h << 5) - h);
  return TAG_COLORS[Math.abs(h) % TAG_COLORS.length];
};

const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const getInitials = (name) =>
  name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U';

/* ── skeleton ───────────────────────────────────────────────── */
const Skeleton = () => (
  <div className="animate-pulse">
    {/* hero skeleton */}
    <div className="w-full aspect-[21/9] bg-gray-200 mb-0" />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-5">
      <div className="flex gap-2">
        <div className="h-5 w-16 bg-gray-200 rounded-full" />
        <div className="h-5 w-20 bg-gray-200 rounded-full" />
      </div>
      <div className="h-10 bg-gray-200 rounded w-4/5" />
      <div className="h-6 bg-gray-200 rounded w-3/5" />
      <div className="flex items-center gap-3 pt-2">
        <div className="w-10 h-10 bg-gray-200 rounded-full" />
        <div className="space-y-1.5">
          <div className="h-3.5 bg-gray-200 rounded w-28" />
          <div className="h-3 bg-gray-200 rounded w-40" />
        </div>
      </div>
      <div className="pt-6 space-y-3">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="h-4 bg-gray-200 rounded"
            style={{ width: `${75 + Math.random() * 25}%` }}
          />
        ))}
      </div>
    </div>
  </div>
);

/* ── main component ─────────────────────────────────────────── */
const PostDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    getPostById(id)
      .then(setPost)
      .catch(() => {
        addToast('Post not found', 'error');
        navigate('/blog');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await deletePost(id);
      addToast('Post deleted successfully', 'success');
      navigate('/blog');
    } catch (err) {
      addToast(err.response?.data?.message || 'Error deleting post', 'error');
      setDeleting(false);
    }
  };

  if (loading) return <Skeleton />;
  if (!post) return null;

  const isAuthor =
    user &&
    (user._id === post.author?._id ||
      user._id === post.author?._id?.toString());

  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero / Cover Image ─────────────────────────────── */}
      {post.coverImage ? (
        <div className="w-full aspect-[21/9] bg-gray-100 overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="w-full h-2 bg-gray-900" />
      )}

      {/* ── Article Container ──────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Back */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-800 mb-8 transition-colors font-medium group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blog
        </Link>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className={`text-xs px-3 py-1 rounded-full font-semibold tracking-wide uppercase ${getTagColor(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-gray-900 leading-[1.2] mb-4">
          {post.title}
        </h1>

        {/* Excerpt / sub-headline */}
        {post.excerpt && (
          <p className="text-lg text-gray-500 leading-relaxed mb-8 font-normal">
            {post.excerpt}
          </p>
        )}

        {/* Author + meta row */}
        <div className="flex items-center justify-between py-5 border-y border-gray-100 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm font-bold overflow-hidden flex-shrink-0">
              {post.author?.avatar ? (
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                getInitials(post.author?.name)
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 leading-tight">
                {post.author?.name}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {formatDate(post.createdAt)}&nbsp;&nbsp;·&nbsp;&nbsp;{post.readTime} min read
              </p>
            </div>
          </div>

          {/* Author controls */}
          {isAuthor && (
            <div className="flex gap-2">
              <Link
                to={`/edit/${post._id}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </Link>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition-colors disabled:opacity-50"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          )}
        </div>

        {/* ── Rich Content ────────────────────────────────── */}
        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* ── Author Bio Card ─────────────────────────────── */}
        <div className="mt-14 pt-10 border-t border-gray-100">
          <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-2xl">
            <div className="w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center text-white text-lg font-bold flex-shrink-0 overflow-hidden">
              {post.author?.avatar ? (
                <img
                  src={post.author.avatar}
                  alt={post.author?.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                getInitials(post.author?.name)
              )}
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1">
                Written by
              </p>
              <p className="font-bold text-gray-900 text-base mb-1.5">
                {post.author?.name}
              </p>
              {post.author?.bio && (
                <p className="text-sm text-gray-500 leading-relaxed">
                  {post.author.bio}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Back to Blog ─────────────────────────────────── */}
        <div className="mt-10 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 btn-primary px-8 py-3"
          >
            ← Back to all posts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage;

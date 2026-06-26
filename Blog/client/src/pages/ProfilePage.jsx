import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserPosts } from '../api/postApi';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const getInitials = (name) =>
  name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
    <div className="aspect-[16/10] bg-gray-200" />
    <div className="p-5 space-y-3">
      <div className="h-4 bg-gray-200 rounded w-4/5" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-2/3" />
    </div>
  </div>
);

const ProfilePage = () => {
  const { userId } = useParams();
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const isOwnProfile = user?._id === userId;

  useEffect(() => {
    window.scrollTo(0, 0);
    getUserPosts(userId)
      .then(setPosts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [userId]);

  // For own profile use auth user data; for others use data from posts
  const profileUser = isOwnProfile ? user : (posts[0]?.author || null);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full bg-gray-900 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0 overflow-hidden">
            {profileUser?.avatar
              ? <img src={profileUser.avatar} alt={profileUser.name} className="w-full h-full object-cover" />
              : getInitials(profileUser?.name || 'U')
            }
          </div>

          {/* Info */}
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-xl font-bold text-gray-900">
              {profileUser?.name || (loading ? '...' : 'Author')}
            </h1>
            {isOwnProfile && user?.email && (
              <p className="text-sm text-gray-400 mt-0.5">{user.email}</p>
            )}
            {profileUser?.bio && (
              <p className="text-gray-600 mt-2 text-sm leading-relaxed max-w-lg">{profileUser.bio}</p>
            )}
            <div className="flex items-center gap-4 mt-3">
              <span className="text-sm text-gray-500">
                <strong className="text-gray-900">{posts.length}</strong> {posts.length === 1 ? 'post' : 'posts'}
              </span>
            </div>
            {isOwnProfile && (
              <Link to="/create" className="btn-primary mt-4 inline-block text-sm px-5 py-2">
                + Write New Post
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          {isOwnProfile ? 'Your Posts' : `Posts by ${profileUser?.name || 'this author'}`}
        </h2>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="text-4xl mb-3">✍️</div>
          <h3 className="font-semibold text-gray-900 mb-1">No posts yet</h3>
          <p className="text-gray-500 text-sm mb-4">
            {isOwnProfile ? "Start sharing your ideas with the world!" : "This author hasn't published yet."}
          </p>
          {isOwnProfile && (
            <Link to="/create" className="btn-primary text-sm px-5 py-2">Write your first post</Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => <PostCard key={post._id} post={post} />)}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;

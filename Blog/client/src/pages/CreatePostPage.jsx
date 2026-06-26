import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { createPost } from '../api/postApi';
import { useToast } from '../context/ToastContext';

const SUGGESTED_TAGS = ['Design', 'Research', 'UX', 'Architecture', 'Frameworks', 'Tools', 'Interview', 'Theory', 'Technology'];

// Quill toolbar configuration
const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['blockquote', 'code-block'],
    ['link', 'image'],
    [{ color: [] }, { background: [] }],
    ['clean'],
  ],
};

const CreatePostPage = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    coverImage: '',
    content: '',
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addTag = (tag) => {
    const trimmed = tag.trim();
    if (trimmed && !form.tags.includes(trimmed)) {
      setForm((prev) => ({ ...prev, tags: [...prev.tags, trimmed] }));
    }
    setTagInput('');
  };

  const removeTag = (tag) =>
    setForm((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }));

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return addToast('Title is required', 'error');
    if (!form.excerpt.trim()) return addToast('Excerpt is required', 'error');
    if (!form.content || form.content === '<p><br></p>') return addToast('Content cannot be empty', 'error');

    setLoading(true);
    try {
      const post = await createPost(form);
      addToast('Post published successfully! 🎉', 'success');
      navigate(`/post/${post._id}`);
    } catch (err) {
      addToast(err.response?.data?.message || 'Error creating post', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Write a new post</h1>
        <p className="text-gray-500 mt-1 text-sm">Share your knowledge with the community</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1.5">
            Title <span className="text-red-400">*</span>
          </label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Write an interesting title..."
            className="input-field text-base font-medium"
            required
          />
        </div>

        {/* Excerpt */}
        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1.5">
            Excerpt <span className="text-red-400">*</span>
          </label>
          <p className="text-xs text-gray-400 mb-2">A short summary shown on the blog listing card (max 350 chars).</p>
          <textarea
            id="excerpt"
            name="excerpt"
            value={form.excerpt}
            onChange={handleChange}
            placeholder="Summarize your post in 2–3 sentences..."
            rows={3}
            maxLength={350}
            className="input-field resize-none"
            required
          />
          <p className="text-xs text-gray-400 mt-1 text-right">{form.excerpt.length}/350</p>
        </div>

        {/* Cover Image */}
        <div>
          <label htmlFor="coverImage" className="block text-sm font-medium text-gray-700 mb-1.5">
            Cover Image URL
          </label>
          <input
            id="coverImage"
            name="coverImage"
            value={form.coverImage}
            onChange={(e) => { handleChange(e); setImgError(false); }}
            placeholder="https://example.com/your-image.jpg"
            className="input-field"
          />
          {form.coverImage && !imgError && (
            <div className="mt-3 aspect-[16/7] rounded-xl overflow-hidden bg-gray-100">
              <img
                src={form.coverImage}
                alt="Cover preview"
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            </div>
          )}
          {imgError && (
            <p className="text-xs text-red-500 mt-1">⚠ Could not load image from this URL.</p>
          )}
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {form.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-full font-medium">
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} className="ml-0.5 text-gray-400 hover:text-gray-700 leading-none">×</button>
                </span>
              ))}
            </div>
          )}
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder='Type a tag and press Enter or comma...'
            className="input-field"
          />
          {/* Suggested tags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {SUGGESTED_TAGS.filter((t) => !form.tags.includes(t)).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => addTag(tag)}
                className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-500 hover:border-gray-700 hover:text-gray-700 transition-colors"
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Content Editor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Content <span className="text-red-400">*</span>
          </label>
          <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-gray-900 focus-within:border-transparent transition-shadow">
            <ReactQuill
              theme="snow"
              value={form.content}
              onChange={(val) => setForm((prev) => ({ ...prev, content: val }))}
              modules={QUILL_MODULES}
              className="bg-white"
              placeholder="Start writing your blog post..."
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            id="publish-btn"
            disabled={loading}
            className="btn-primary px-7 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Publishing...
              </span>
            ) : 'Publish Post'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="btn-secondary px-5 py-2.5"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostPage;

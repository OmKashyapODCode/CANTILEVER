import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { getPostById, updatePost } from '../api/postApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const SUGGESTED_TAGS = ['Design', 'Research', 'UX', 'Architecture', 'Frameworks', 'Tools', 'Interview', 'Theory', 'Technology'];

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

const EditPostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({ title: '', excerpt: '', coverImage: '', content: '', tags: [] });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getPostById(id)
      .then((post) => {
        // Verify the current user is the post author
        const authorId = post.author?._id?.toString() || post.author;
        if (user._id !== authorId) {
          addToast('You are not authorized to edit this post', 'error');
          navigate('/blog');
          return;
        }
        setForm({
          title: post.title,
          excerpt: post.excerpt,
          coverImage: post.coverImage || '',
          content: post.content,
          tags: post.tags || [],
        });
      })
      .catch(() => {
        addToast('Error loading post', 'error');
        navigate('/blog');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addTag = (tag) => {
    const trimmed = tag.trim();
    if (trimmed && !form.tags.includes(trimmed)) setForm((p) => ({ ...p, tags: [...p.tags, trimmed] }));
    setTagInput('');
  };
  const removeTag = (tag) => setForm((p) => ({ ...p, tags: p.tags.filter((t) => t !== tag) }));
  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(tagInput); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return addToast('Title is required', 'error');
    if (!form.excerpt.trim()) return addToast('Excerpt is required', 'error');

    setSaving(true);
    try {
      const updated = await updatePost(id, form);
      addToast('Post updated successfully!', 'success');
      navigate(`/post/${updated._id}`);
    } catch (err) {
      addToast(err.response?.data?.message || 'Error updating post', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Edit Post</h1>
        <p className="text-gray-500 mt-1 text-sm">Update your blog post</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        <div>
          <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-1.5">Title <span className="text-red-400">*</span></label>
          <input id="edit-title" name="title" value={form.title} onChange={handleChange} className="input-field text-base font-medium" required />
        </div>

        <div>
          <label htmlFor="edit-excerpt" className="block text-sm font-medium text-gray-700 mb-1.5">Excerpt <span className="text-red-400">*</span></label>
          <textarea id="edit-excerpt" name="excerpt" value={form.excerpt} onChange={handleChange} rows={3} maxLength={350} className="input-field resize-none" required />
          <p className="text-xs text-gray-400 mt-1 text-right">{form.excerpt.length}/350</p>
        </div>

        <div>
          <label htmlFor="edit-cover" className="block text-sm font-medium text-gray-700 mb-1.5">Cover Image URL</label>
          <input id="edit-cover" name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://..." className="input-field" />
          {form.coverImage && (
            <div className="mt-3 aspect-[16/7] rounded-xl overflow-hidden bg-gray-100">
              <img src={form.coverImage} alt="Cover preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {form.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-full font-medium">
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} className="ml-0.5 text-gray-400 hover:text-gray-700">×</button>
                </span>
              ))}
            </div>
          )}
          <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={handleTagKeyDown} placeholder="Type a tag and press Enter..." className="input-field" />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {SUGGESTED_TAGS.filter((t) => !form.tags.includes(t)).map((tag) => (
              <button key={tag} type="button" onClick={() => addTag(tag)} className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-500 hover:border-gray-700 hover:text-gray-700 transition-colors">
                + {tag}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Content <span className="text-red-400">*</span></label>
          <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-gray-900 focus-within:border-transparent transition-shadow">
            <ReactQuill
              theme="snow"
              value={form.content}
              onChange={(val) => setForm((p) => ({ ...p, content: val }))}
              modules={QUILL_MODULES}
              className="bg-white"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" id="save-btn" disabled={saving} className="btn-primary px-7 py-2.5 disabled:opacity-50">
            {saving ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving...
              </span>
            ) : 'Save Changes'}
          </button>
          <button type="button" onClick={() => navigate(`/post/${id}`)} className="btn-secondary px-5 py-2.5">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditPostPage;

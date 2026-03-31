import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { toast } from 'react-hot-toast';
import * as studentsApi from '../api/students.js';

export default function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', age: '', class: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [savedAt, setSavedAt] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await studentsApi.getStudentById(id);
        const student = res.data?.data;
        setForm({
          name: student?.name || '',
          email: student?.email || '',
          age: student?.age ?? '',
          class: student?.class || '',
        });
        setSavedAt(new Date());
      } catch {
        setFetchError('Could not load student. Please go back and try again.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    else if (form.name.length > 50) e.name = 'Name must be 50 characters or less.';
    if (!form.email.trim()) e.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Please enter a valid academic email address.';
    if (form.age && (isNaN(form.age) || Number(form.age) < 1 || Number(form.age) > 100))
      e.age = 'Age must be between 1 and 100.';
    if (form.class && form.class.length > 20)
      e.class = 'Class must be 20 characters or less.';
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((err) => ({ ...err, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      await studentsApi.updateStudent(id, {
        name: form.name,
        email: form.email,
        age: form.age ? Number(form.age) : null,
        class: form.class || null,
      });
      toast.success('Student updated successfully');
      setSavedAt(new Date());
      navigate('/');
    } catch (err) {
      setErrors({ submit: err?.response?.data?.message || 'Failed to save changes.' });
    } finally {
      setSaving(false);
    }
  };

  const timeAgo = (date) => {
    if (!date) return 'never';
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    return `${Math.floor(diff / 3600)} hrs ago`;
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      {/* Back link */}
      <Link
        to="/"
        id="btn-back-to-directory"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-gray-700 mb-8 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Directory
      </Link>

      {fetchError ? (
        <div className="max-w-lg mx-auto text-center py-20 text-red-500">{fetchError}</div>
      ) : loading ? (
        <div className="max-w-lg mx-auto flex flex-col items-center justify-center py-20 text-gray-400">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
          Loading student...
        </div>
      ) : (
        <div className="max-w-lg mx-auto">
          {/* Form Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Student Profile</h1>
            <p className="text-sm text-gray-500 mb-6">Update the student's personal information and contact details.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input
                  id="input-edit-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={50}
                  className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors bg-gray-50 ${
                    errors.name ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-[#2563EB] focus:bg-white'
                  }`}
                />
                {errors.name ? (
                  <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                ) : form.name.length >= 50 ? (
                  <p className="text-xs text-orange-500 mt-1">Maximum 50 characters allowed.</p>
                ) : null}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <div className="relative">
                  <input
                    id="input-edit-email"
                    name="email"
                    type="text"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      errors.email
                        ? 'border-red-400 bg-red-50 text-red-800 pr-10 focus:border-red-400'
                        : 'bg-gray-50 border-gray-200 focus:border-[#2563EB] focus:bg-white'
                    }`}
                  />
                  {errors.email && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              {/* Age + Class */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Age</label>
                  <input
                    id="input-edit-age"
                    name="age"
                    type="number"
                    min="1"
                    max="100"
                    value={form.age}
                    onChange={handleChange}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors bg-gray-50 ${
                      errors.age ? 'border-red-400' : 'border-gray-200 focus:border-[#2563EB] focus:bg-white'
                    }`}
                  />
                  {errors.age && <p className="text-xs text-red-500 mt-1">{errors.age}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Class</label>
                  <input
                    id="input-edit-class"
                    name="class"
                    value={form.class}
                    onChange={handleChange}
                    maxLength={20}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors bg-gray-50 ${
                      errors.class ? 'border-red-400' : 'border-gray-200 focus:border-[#2563EB] focus:bg-white'
                    }`}
                  />
                  {errors.class && <p className="text-xs text-red-500 mt-1">{errors.class}</p>}
                </div>
              </div>

              {errors.submit && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{errors.submit}</p>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-1">
                <button
                  id="btn-cancel-edit"
                  type="button"
                  onClick={() => navigate('/')}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  id="btn-save-changes"
                  type="submit"
                  disabled={saving}
                  className="flex-1 flex justify-center items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors"
                >
                  {saving && <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white"></div>}
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
          
        </div>
      )}
    </main>
  );
}

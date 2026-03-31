import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import * as studentsApi from '../api/students.js';

const EMPTY = { name: '', email: '', age: '', class: '' };

export default function StudentModal({ isOpen, student, onClose, onSaved }) {
  const isEdit = !!student;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(
        student
          ? { name: student.name || '', email: student.email || '', age: student.age || '', class: student.class || '' }
          : EMPTY
      );
      setErrors({});
    }
  }, [isOpen, student]);

  if (!isOpen) return null;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    else if (form.name.length > 50) e.name = 'Name must be 50 characters or less.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.age && (isNaN(form.age) || Number(form.age) < 1 || Number(form.age) > 100)) e.age = 'Age must be between 1 and 100.';
    if (form.class && form.class.length > 20) e.class = 'Class must be 20 characters or less.';
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((err) => ({ ...err, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }

    setLoading(true);
    try {
      const payload = { name: form.name, email: form.email, age: form.age ? Number(form.age) : null, class: form.class || null };
      if (isEdit) {
        await studentsApi.updateStudent(student.id, payload);
        toast.success('Student updated successfully');
      } else {
        await studentsApi.createStudent(payload);
        toast.success('Student added successfully');
      }
      onSaved();
    } catch (err) {
      setErrors({ submit: err?.response?.data?.message || 'Something went wrong.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            {isEdit ? 'Edit Student' : 'Add New Student'}
          </h2>
          <button
            id="btn-modal-close"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              id="input-student-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              maxLength={50}
              placeholder="e.g. John Doe"
              className={`w-full px-3 py-2 rounded-lg border text-sm outline-none transition-colors ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-300 focus:border-[#2563EB]'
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              id="input-student-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. john@university.edu"
              className={`w-full px-3 py-2 rounded-lg border text-sm outline-none transition-colors ${errors.email ? 'border-red-400 bg-red-50' : 'border-gray-300 focus:border-[#2563EB]'
                }`}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Age + Class in a row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
              <input
                id="input-student-age"
                name="age"
                type="number"
                min="1"
                max="100"
                value={form.age}
                onChange={handleChange}
                placeholder="e.g. 20"
                className={`w-full px-3 py-2 rounded-lg border text-sm outline-none transition-colors ${errors.age ? 'border-red-400 bg-red-50' : 'border-gray-300 focus:border-[#2563EB]'
                  }`}
              />
              {errors.age && <p className="text-xs text-red-500 mt-1">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <input
                id="input-student-class"
                name="class"
                value={form.class}
                onChange={handleChange}
                maxLength={20}
                placeholder="e.g. 10th Grade"
                className={`w-full px-3 py-2 rounded-lg border text-sm outline-none transition-colors ${errors.class ? 'border-red-400 bg-red-50' : 'border-gray-300 focus:border-[#2563EB]'
                  }`}
              />
              {errors.class && <p className="text-xs text-red-500 mt-1">{errors.class}</p>}
            </div>
          </div>

          {errors.submit && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{errors.submit}</p>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              id="btn-student-cancel"
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              id="btn-student-submit"
              type="submit"
              disabled={loading}
              className="flex-1 flex justify-center items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors"
            >
              {loading && <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white"></div>}
              {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

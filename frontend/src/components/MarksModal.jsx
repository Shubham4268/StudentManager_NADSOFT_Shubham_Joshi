import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import * as studentsApi from '../api/students.js';
import * as marksApi from '../api/marks.js';
import ConfirmDialog from './ConfirmDialog.jsx';

export default function MarksModal({ isOpen, student, onClose }) {
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ subject: '', score: '' });
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ subject: '', score: '' });
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const fetchMarks = async () => {
    if (!student?.id) return;
    setLoading(true);
    try {
      const res = await studentsApi.getStudentById(student.id);
      setMarks(res.data?.data?.marks || []);
    } catch {
      setMarks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && student) {
      setForm({ subject: '', score: '' });
      setFormErrors({});
      setEditingId(null);
      fetchMarks();
    }
  }, [isOpen, student]);

  if (!isOpen) return null;

  const validateForm = (f) => {
    const e = {};
    if (!f.subject.trim()) e.subject = 'Subject is required.';
    else if (f.subject.length > 30) e.subject = 'Subject must be 30 characters or less.';
    if (!f.score) e.score = 'Score is required.';
    else if (isNaN(f.score) || Number(f.score) < 0 || Number(f.score) > 100) e.score = 'Score must be 0–100.';
    return e;
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const errs = validateForm(form);
    if (Object.keys(errs).length) { setFormErrors(errs); return; }
    setSaving(true);
    try {
      await marksApi.addMarks({ student_id: student.id, subject: form.subject, score: Number(form.score) });
      toast.success('Marks added successfully');
      setForm({ subject: '', score: '' });
      setFormErrors({});
      fetchMarks();
    } catch (err) {
      setFormErrors({ submit: err?.response?.data?.message || 'Failed to add marks.' });
    } finally {
      setSaving(false);
    }
  };

  const handleEditSave = async (id) => {
    const errs = validateForm(editForm);
    if (Object.keys(errs).length) { setFormErrors(errs); return; }
    setSaving(true);
    try {
      await marksApi.updateMarks(id, { subject: editForm.subject, score: Number(editForm.score) });
      toast.success('Marks updated successfully');
      setEditingId(null);
      setFormErrors({});
      fetchMarks();
    } catch {
      setFormErrors({ submit: 'Failed to update marks.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDeleteId) return;
    setDeletingId(confirmDeleteId);
    try {
      await marksApi.deleteMarks(confirmDeleteId);
      toast.success('Marks deleted successfully');
      fetchMarks();
    } catch {
      /* ignore */
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  const startEdit = (mark) => {
    setEditingId(mark.id);
    setEditForm({ subject: mark.subject, score: String(mark.score) });
    setFormErrors({});
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="font-semibold text-gray-800 text-2xl">Marks
              <span className="text-sm text-gray-500 ml-2">(Marks for each subject)</span>
            </h2>
            <h4 className="text-base  text-gray-800 mt-2"><span className="font-semibold">Name:</span> {student?.name}</h4>
            <div className="flex gap-4 justify-between">
              <h4 className="text-base  text-gray-800 mt-2"><span className="font-semibold">Class:</span> {student?.class}</h4>
              <h4 className="text-base  text-gray-800 mt-2"><span className="font-semibold">Age:</span> {student?.age}</h4>
            </div>
          </div>
          <button
            id="btn-marks-modal-close"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Marks List */}
        <div className="overflow-y-auto flex-1 px-6 py-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-6 gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <p className="text-sm text-gray-400 text-center">Loading marks...</p>
            </div>
          ) : marks.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No marks recorded yet.</p>
          ) : (
            <div className="space-y-2">
              {marks.map((mark) => (
                <div key={mark.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                  {editingId === mark.id ? (
                    <>
                      <div className="flex-1 relative">
                        <input
                          value={editForm.subject}
                          onChange={(e) => setEditForm((f) => ({ ...f, subject: e.target.value }))}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md outline-none focus:border-blue-400"
                          placeholder="Subject"
                          maxLength={30}
                        />
                        {editForm.subject.length >= 30 && <span className="absolute right-2 top-1.5 text-[10px] text-orange-500">Max limit reached</span>}
                      </div>
                      <input
                        type="number"
                        value={editForm.score}
                        onChange={(e) => setEditForm((f) => ({ ...f, score: e.target.value }))}
                        className="w-20 px-2 py-1 text-sm border border-gray-300 rounded-md outline-none focus:border-blue-400"
                        placeholder="Score"
                        min="0" max="100"
                      />
                      <button onClick={() => handleEditSave(mark.id)} disabled={saving} className="text-xs text-white bg-blue-600 hover:bg-blue-700 px-2.5 py-1 rounded-md">Save</button>
                      <button onClick={() => setEditingId(null)} className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded-md">×</button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 text-sm font-medium text-gray-700">{mark.subject}</span>
                      <span className={`text-sm font-semibold px-2 py-0.5 rounded-full ${mark.score >= 75 ? 'bg-green-100 text-green-700' :
                        mark.score >= 50 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>{mark.score}</span>
                      <button
                        onClick={() => startEdit(mark)}
                        className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        title="Edit mark"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setConfirmDeleteId(mark.id)}
                        disabled={deletingId === mark.id}
                        className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete mark"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
              ))}
              {formErrors.submit && <p className="text-xs text-red-500">{formErrors.submit}</p>}
            </div>
          )}
        </div>

        {/* Add Mark Form */}
        <div className="border-t border-gray-100 px-6 py-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Add Marks</p>
          <form onSubmit={handleAdd} className="flex gap-2 items-start">
            <div className="flex-1">
              <input
                id="input-mark-subject"
                value={form.subject}
                onChange={(e) => { setForm((f) => ({ ...f, subject: e.target.value })); setFormErrors({}); }}
                placeholder="Subject"
                maxLength={30}
                className={`w-full px-3 py-2 text-sm border rounded-lg outline-none transition-colors ${formErrors.subject ? 'border-red-400' : 'border-gray-300 focus:border-blue-400'}`}
              />
              {formErrors.subject ? (
                <p className="text-xs text-red-500 mt-1">{formErrors.subject}</p>
              ) : form.subject.length >= 30 ? (
                <p className="text-xs text-orange-500 mt-1">Maximum 30 characters allowed.</p>
              ) : null}
            </div>
            <div className="w-24">
              <input
                id="input-mark-score"
                type="number"
                min="0" max="100"
                value={form.score}
                onChange={(e) => { setForm((f) => ({ ...f, score: e.target.value })); setFormErrors({}); }}
                placeholder="Score"
                className={`w-full px-3 py-2 text-sm border rounded-lg outline-none transition-colors ${formErrors.score ? 'border-red-400' : 'border-gray-300 focus:border-blue-400'}`}
              />
              {formErrors.score && <p className="text-xs text-red-500 mt-1">{formErrors.score}</p>}
            </div>
            <button
              id="btn-add-mark"
              type="submit"
              disabled={saving}
              className="px-4 py-2 flex items-center justify-center gap-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {saving && <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white"></div>}
              {saving ? 'Adding...' : '+ Add'}
            </button>
          </form>
        </div>
      </div>

      <ConfirmDialog
        isOpen={!!confirmDeleteId}
        title="Delete Marks"
        message="Are you sure you want to delete this mark? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteId(null)}
        loading={deletingId !== null}
      />
    </div>
  );
}

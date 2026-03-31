import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-hot-toast';
import * as studentsApi from '../api/students.js';
import StudentTable from '../components/StudentTable.jsx';
import Pagination from '../components/Pagination.jsx';
import StudentModal from '../components/StudentModal.jsx';
import MarksModal from '../components/MarksModal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

export default function StudentsPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modals
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [marksStudent, setMarksStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchStudents = useCallback(async (p = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await studentsApi.getStudents(p, 10);
      const { data, pagination: pg } = res.data.data;
      setStudents(data);
      setPagination({ ...pg, page: p });
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load students.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents(page);
  }, [page, fetchStudents]);

  const handlePageChange = (p) => setPage(p);

  const handleEdit = (student) => {
    navigate(`/${student.id}/edit`);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await studentsApi.deleteStudent(deleteTarget.id);
      toast.success('Student deleted successfully');
      setDeleteTarget(null);
      fetchStudents(page);
    } catch {
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      {/* Page Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Students Registry</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track student enrollment and academic performance.</p>
        </div>
        <button
          id="btn-add-student"
          onClick={() => setAddModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Add Student
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">{error}</div>
      )}

      {/* Table */}
      {loading ? (
        <div className="bg-white rounded-lg border border-gray-200 py-20 flex flex-col items-center justify-center gap-4 text-gray-400 text-sm">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          Loading students...
        </div>
      ) : (
        <StudentTable
          students={students}
          onEdit={handleEdit}
          onMarks={(s) => setMarksStudent(s)}
          onDelete={(s) => setDeleteTarget(s)}
        />
      )}

      {/* Pagination */}
      {pagination && (
        <Pagination pagination={pagination} onPageChange={handlePageChange} />
      )}


      {/* Modals */}
      <StudentModal
        isOpen={addModalOpen}
        student={null}
        onClose={() => setAddModalOpen(false)}
        onSaved={() => { setAddModalOpen(false); fetchStudents(1); setPage(1); }}
      />

      <MarksModal
        isOpen={!!marksStudent}
        student={marksStudent}
        onClose={() => setMarksStudent(null)}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Student"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </main>
  );
}

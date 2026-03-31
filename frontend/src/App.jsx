import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import EditStudentPage from './pages/EditStudentPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Toaster position="bottom-right" />
        <Navbar />
        <Routes>
          <Route path="/" element={<StudentsPage />} />
          <Route path="/:id/edit" element={<EditStudentPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

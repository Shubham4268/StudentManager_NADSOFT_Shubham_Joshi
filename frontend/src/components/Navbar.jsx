import { Link, useLocation } from 'react-router';

export default function Navbar() {
  const location = useLocation();



  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-14">
        {/* Brand */}
        <div className="flex items-center gap-8">
          <Link to="/" className="text-[#2563EB] font-bold text-lg tracking-tight">
            Student Management
          </Link>
        </div>        
      </div>
    </header>
  );
}

import React from "react";

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700",
  "bg-orange-100 text-orange-700",
  "bg-green-100 text-green-700",
  "bg-purple-100 text-purple-700",
  "bg-pink-100 text-pink-700",
  "bg-yellow-100 text-yellow-700",
];

function getInitials(name = "") {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getColor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

// Icons
const IconWrapper = ({ children, className = "", ...props }) => (
  <button
    className={`p-2 rounded-lg transition-all duration-150 hover:scale-105 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const MarksIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const EditIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

const DeleteIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export default function StudentTable({ students, onEdit, onMarks, onDelete }) {
  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 py-20 text-center text-gray-400 shadow-sm">
        <p className="text-sm">No students found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

      {/* Header */}
      <div className="grid grid-cols-[minmax(180px,1.5fr)_minmax(180px,1.5fr)_150px_150px_200px] px-6 py-4 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wide">
        <span>Name</span>
        <span>Email</span>
        <span className="text-center">Class</span>
        <span className="text-center">Age</span>
        <span className="text-right mr-10">Actions</span>
      </div>

      {/* Rows */}
      {students.map((student) => {
        const initials = getInitials(student.name);
        const colorClass = getColor(student.name);

        return (
          <div
            key={student.id}
            className="grid grid-cols-[minmax(180px,1.5fr)_minmax(180px,1.5fr)_150px_150px_200px] items-center px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-all duration-150"
          >

            {/* Name */}
            <div className="flex items-center gap-3 min-w-0">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${colorClass}`}>
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">
                  {student.name}
                </p>
                <p className="text-xs text-gray-400">ID: {student.id}</p>
              </div>
            </div>

            {/* Email */}
            <span className="text-sm text-gray-600 truncate">
              {student.email}
            </span>

            {/* Class */}
            <span className="text-sm text-gray-700 text-center font-medium">
              {student.class || "-"}
            </span>

            {/* Age */}
            <span className="text-sm text-gray-700 text-center">
              {student.age || "-"}
            </span>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2">

              <IconWrapper
                onClick={() => onMarks(student)}
                className="text-blue-500 hover:bg-blue-50"
                title="View Marks"
              >
                <MarksIcon />
              </IconWrapper>

              <IconWrapper
                onClick={() => onEdit(student)}
                className="text-gray-500 hover:bg-gray-100"
                title="Edit"
              >
                <EditIcon />
              </IconWrapper>

              <IconWrapper
                onClick={() => onDelete(student)}
                className="text-red-500 hover:bg-red-50"
                title="Delete"
              >
                <DeleteIcon />
              </IconWrapper>

            </div>
          </div>
        );
      })}
    </div>
  );
}
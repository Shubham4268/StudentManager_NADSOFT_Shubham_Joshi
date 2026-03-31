export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { page, totalPages, total, limit } = pagination;
  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  // Build visible page numbers: always show 1, current-1, current, current+1, last
  const getPages = () => {
    const pages = new Set([1, totalPages]);
    for (let i = Math.max(1, page - 1); i <= Math.min(totalPages, page + 1); i++) {
      pages.add(i);
    }
    return [...pages].sort((a, b) => a - b);
  };

  const pages = getPages();
  const buttons = [];
  let prev = null;
  for (const p of pages) {
    if (prev !== null && p - prev > 1) {
      buttons.push('...');
    }
    buttons.push(p);
    prev = p;
  }

  return (
    <div className="flex items-center justify-between mt-4 px-1">
      <span className="text-sm text-gray-500">
        Showing {from} to {to} of {total} students
      </span>

      <div className="flex items-center gap-1">
        <button
          id="btn-prev-page"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="px-3 py-1.5 text-sm text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>

        {buttons.map((btn, i) =>
          btn === '...' ? (
            <span key={`ellipsis-${i}`} className="px-2 text-gray-400 text-sm">...</span>
          ) : (
            <button
              key={btn}
              id={`btn-page-${btn}`}
              onClick={() => onPageChange(btn)}
              className={`h-8 w-8 text-sm rounded-md font-medium transition-colors ${
                btn === page
                  ? 'bg-[#2563EB] text-white'
                  : 'text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {btn}
            </button>
          )
        )}

        <button
          id="btn-next-page"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-1.5 text-sm text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}

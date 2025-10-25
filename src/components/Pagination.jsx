import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pagesToShow = 5;
  const start = Math.max(1, currentPage - Math.floor(pagesToShow / 2));
  const end = Math.min(totalPages, start + pagesToShow - 1);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex items-center justify-center gap-3 py-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 transition-transform duration-200"
      >
        <ChevronLeft size={18} />
      </button>

      {start > 1 && (
        <button
          onClick={() => onPageChange(1)}
          className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:scale-110 transition-transform duration-200"
        >
          1
        </button>
      )}

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-10 h-10 rounded-full font-semibold transition-all duration-200 ${
            p === currentPage
              ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg scale-105"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:scale-110"
          }`}
        >
          {p}
        </button>
      ))}

      {end < totalPages && (
        <button
          onClick={() => onPageChange(totalPages)}
          className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:scale-110 transition-transform duration-200"
        >
          {totalPages}
        </button>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 transition-transform duration-200"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;

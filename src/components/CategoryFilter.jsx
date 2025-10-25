const CategoryFilter = ({ selected, onSelect, theme }) => {
  const categories = [
    "",
    "technology",
    "business",
    "sports",
    "entertainment",
    "health",
    "science",
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat || "all"}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
            selected === cat
              ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105"
              : theme === "dark"
              ? "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
          }`}
        >
          {cat || "All"}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;

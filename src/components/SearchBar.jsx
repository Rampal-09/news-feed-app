import { useState } from "react";
import { Search } from "lucide-react";

const SearchBar = ({ onSearch, theme }) => {
  const [value, setValue] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(value.trim() || "latest");
    setValue("");
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center gap-3 w-full max-w-3xl mx-auto"
    >
      <div className="flex-1 relative">
        <input
          className={`w-full px-4 py-3 pl-12 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
            theme === "dark"
              ? "bg-gray-800 text-gray-100 placeholder-gray-400 border border-gray-700"
              : "bg-white text-gray-900 placeholder-gray-500 border border-gray-300"
          }`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search news (e.g. technology, bitcoin, sports)"
          type="text"
        />
        <div
          className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${
            theme === "dark" ? "text-gray-400" : "text-gray-500"
          }`}
        >
          <Search size={18} />
        </div>
      </div>

      <button
        type="submit"
        className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:scale-105 transform transition-all duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-purple-300"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;

import ThemeToggle from "./ThemeToggle";

const Header = ({ theme, setTheme }) => {
  return (
    <header
      className={`shadow-lg transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-800 border-b border-gray-700"
          : "bg-white border-b border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="relative group">
            <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-500 bg-clip-text text-transparent">
              NewsHub
            </h1>

            <div className="absolute left-0 right-0 -bottom-1 h-1 rounded-full scale-x-0 group-hover:scale-x-100 transform origin-left transition-transform duration-300 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-500" />
          </div>

          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </header>
  );
};

export default Header;

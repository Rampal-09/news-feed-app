import { Sun, Moon } from "lucide-react";

const ThemeToggle = ({ theme, setTheme }) => {
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white 
                 hover:scale-110 transition-transform duration-300 ease-in-out shadow-lg"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

export default ThemeToggle;

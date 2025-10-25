import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ArticleList from "./components/ArticleList";
import Pagination from "./components/Pagination";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const API_BASE = import.meta.env.VITE_NEWS_API_URL;

export default function App() {
  const [theme, setTheme] = useState("light");

  const [query, setQuery] = useState("latest");
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const pageSize = 9;

  useEffect(() => {
    async function fetchArticles() {
      setLoading(true);
      setError("");
      try {
        const q = encodeURIComponent(query + (category ? ` ${category}` : ""));

        const url = `${API_BASE}/search?q=${q}&token=${API_KEY}&lang=en&page=${page}&max=${pageSize}`;

        const res = await fetch(url);
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`Network error: ${res.status} ${txt}`);
        }
        const data = await res.json();

        setArticles(data.articles || data.results || []);
        const total =
          data.totalArticles ||
          data.totalResults ||
          data.total ||
          data.pagination?.total ||
          0;
        const calcPages = total ? Math.ceil(total / pageSize) : 1;
        setTotalPages(calcPages >= 1 ? calcPages : 1);
      } catch (err) {
        setError(err.message || "Something went wrong while fetching news.");
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, [query, category, page]);

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-100"
      }`}
    >
      >
      <Header theme={theme} setTheme={setTheme} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <SearchBar
            onSearch={(q) => {
              setQuery(q);
              setPage(1);
            }}
            theme={theme}
          />

          <CategoryFilter
            selected={category}
            onSelect={(c) => {
              setCategory(c);
              setPage(1);
            }}
            theme={theme}
          />

          {error ? (
            <div
              className="rounded-lg p-4 shadow-md text-white bg-gradient-to-r from-red-500 via-pink-600 to-purple-600 animate-fade-in"
              style={{ animationDuration: "350ms" }}
            >
              <strong className="block text-lg">Error</strong>
              <p className="mt-1">{error}</p>
            </div>
          ) : null}

          <ArticleList
            articles={articles}
            loading={loading}
            page={page}
            pageSize={pageSize}
          />

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(p) => {
              const safe = Math.max(1, Math.min(totalPages, p));
              setPage(safe);
            }}
          />
        </div>
      </main>
    </div>
  );
}

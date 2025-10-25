import ArticleCard from "./ArticleCard";

const ArticleList = ({ articles = [], loading, pageSize }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: pageSize }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden shadow-md bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 animate-pulse"
          >
            <div className="h-44 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-30" />
            <div className="p-4">
              <div className="h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700 mb-3" />
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700 mb-2" />
              <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="text-center py-16 text-gray-600 dark:text-gray-300">
        No articles found. Try a different search or category.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((a, idx) => (
        <ArticleCard key={a.url ?? idx} article={a} />
      ))}
    </div>
  );
};

export default ArticleList;

const ArticleCard = ({ article }) => {
  const title = article.title || article.heading || "Untitled";
  const desc = article.description || article.summary || article.content || "";
  const img = article.image || article.urlToImage || article.thumbnail;

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-xl overflow-hidden shadow-md bg-white dark:bg-gray-700 transform transition-transform duration-300 hover:translate-y-[-4px] hover:scale-[1.01] "
    >
      <div className="relative overflow-hidden">
        {img ? (
          <img
            src={img}
            alt={title}
            className="w-full h-44 object-cover transform transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-44 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 opacity-30 flex items-center justify-center text-white">
            <span className="uppercase tracking-wide text-sm">No Image</span>
          </div>
        )}

        <div className="absolute left-0 right-0 bottom-0 h-16 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 w-12 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 opacity-90" />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2 transition-colors duration-200 group-hover:text-purple-600 dark:group-hover:text-pink-400">
          {title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
          {desc}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>
            {article.source?.name || article.source || "Unknown source"}
          </span>
          <span>
            {new Date(
              article.publishedAt || article.published || Date.now()
            ).toLocaleString()}
          </span>
        </div>
      </div>
    </a>
  );
};

export default ArticleCard;

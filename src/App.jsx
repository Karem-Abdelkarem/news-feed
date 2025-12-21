import { useEffect, useRef, useState } from "react";
import "./App.css";
import NewsFeed from "./components/NewsFeed";
import NewsHeader from "./components/NewsHeader";
import { debounce } from "lodash";

const PAGE_SIZE = 10;

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("general");
  const pageNumber = useRef(1);
  const queryValue = useRef("");

  const loadData = async (currentCategory) => {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=${currentCategory}&q=${
        queryValue.current
      }&pageSize=${PAGE_SIZE}&page=${pageNumber.current}&country=us&apiKey=${
        import.meta.env.VITE_NEWS_API_KEY
      }`
    );

    if (!response.ok) {
      throw new Error(`API Error ${response.status}`);
    }

    const data = await response.json();

    if (data.status === "error") {
      throw new Error(data.message || "API returned an error");
    }
    return (
      data.articles.map((article) => {
        const { title, description, author, publishedAt, urlToImage, url } =
          article;
        return {
          url,
          title,
          description,
          author,
          publishedAt,
          image: urlToImage,
        };
      }) || []
    );
  };

  const updateArticles = async (currentCategory) => {
    setLoading(true);
    setError("");
    try {
      const newQuery = await loadData(currentCategory || category);
      setArticles(newQuery);
    } catch (error) {
      setError(error.message || "Failed to load articles");
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  const debouncedLoadData = useRef(
    debounce(() => {
      updateArticles();
    }, 500)
  ).current;

  useEffect(() => {
    return () => {
      updateArticles();
      debouncedLoadData.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchChange = (newQuery) => {
    pageNumber.current = 1;
    queryValue.current = newQuery;
    debouncedLoadData();
  };

  const handleNextClick = () => {
    pageNumber.current += 1;
    updateArticles();
  };

  const handlePreviousClick = () => {
    pageNumber.current -= 1;
    updateArticles();
  };

  const onCategoryChange = (e) => {
    setCategory(e.target.value);
    pageNumber.current = 1;
    updateArticles(e.target.value);
  };

  return (
    <main className="font-roboto">
      <NewsHeader
        onSearchChange={handleSearchChange}
        category={category}
        onCategoryChange={onCategoryChange}
      />
      <div className="min-w-[320px] max-w-3xl mx-auto mb-5 px-2.5">
        {error.length === 0 ? (
          <NewsFeed articles={articles} loading={loading} />
        ) : (
          <p className="text-red-500 text-center my-4">{error}</p>
        )}
        <section className="flex items-center justify-between">
          <button
            className="bg-[#1f1f1f] text-white py-1.5 px-2.5 rounded-md cursor-pointer disabled:bg-gray-600 disabled:cursor-not-allowed"
            onClick={handlePreviousClick}
            disabled={loading || pageNumber.current === 1}
          >
            Previous
          </button>
          <button
            className="bg-[#1f1f1f] text-white py-1.5 px-2.5 rounded-md cursor-pointer disabled:bg-gray-600 disabled:cursor-not-allowed"
            onClick={handleNextClick}
            disabled={loading || articles.length < PAGE_SIZE - 1}
          >
            Next
          </button>
        </section>
      </div>
    </main>
  );
}

export default App;

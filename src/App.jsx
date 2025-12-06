import { useEffect, useState } from "react";
import "./App.css";
import NewsFeed from "./components/NewsFeed";
import NewsHeader from "./components/NewsHeader";

function App() {
  const [articles, setArticles] = useState([]);

  const loadData = async () => {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&apiKey=${
        import.meta.env.VITE_NEWS_API_KEY
      }`
    );
    const data = await response.json();
    return data.articles.map((article) => {
      const { title, description, author, publishedAt, urlToImage } = article;
      return {
        title,
        description,
        author,
        publishedAt,
        image: urlToImage,
      };
    });
  };

  useEffect(() => {
    loadData().then(setArticles);
  }, []);

  return (
    <main className="font-roboto">
      <NewsHeader />
      <div className="min-w-[320px] max-w-3xl mx-auto">
        <NewsFeed articles={articles} />
      </div>
    </main>
  );
}

export default App;

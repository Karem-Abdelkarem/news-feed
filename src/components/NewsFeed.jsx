import NewsArticle from "./NewsArticle";

const NewsFeed = ({ articles }) => {
  return (
    <main className="max-w-3xl">
      <h2 className="text-white text-3xl my-4">Your briefing</h2>
      {articles.map((article) => (
        <NewsArticle key={JSON.stringify(article)} {...article} />
      ))}
    </main>
  );
};
export default NewsFeed;

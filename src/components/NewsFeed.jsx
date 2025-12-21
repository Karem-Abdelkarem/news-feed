import ArticleSkeleton from "./ArticleSkeleton";
import NewsArticle from "./NewsArticle";

const NewsFeed = ({ articles, loading }) => {
  let content = (
    <>
      <h2 className="text-white text-3xl my-4">Your briefing</h2>
      {articles.map((article) => (
        <NewsArticle key={JSON.stringify(article)} {...article} />
      ))}
    </>
  );

  if (!articles.length) {
    content = (
      <p className="text-3xl text-[#BDC1C6] text-center mt-20">
        There are no items to show.
      </p>
    );
  }

  if (loading) {
    content = Array.from({ length: 5 }).map((_, i) => (
      <ArticleSkeleton key={i} />
    ));
  }

  return <main className="max-w-3xl">{content}</main>;
};
export default NewsFeed;

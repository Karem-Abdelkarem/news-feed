const NewsArticle = ({
  image,
  title,
  description,
  author,
  publishedAt,
  url,
}) => {
  return (
    <article className=" w-full bg-[#1f1f1f] p-3 rounded-xl mb-3.5 shadow">
      <section>
        {image && (
          <img
            className="h-50 mb-2 rounded-lg"
            src={image}
            alt="Sample Article"
          />
        )}
        <a href={url} target="_blank" className="no-underline">
          <div className="text-[#e3e3e3] mb-2 hover:underline">
            <p className="text-xl text-white">{title}</p>
            <p>{description} </p>
          </div>
        </a>
      </section>
      <section className="text-[#c4c7c5] flex items-center">
        <p> {new Date(publishedAt).toLocaleDateString()} </p>
        {author && (
          <>
            <span className="bg-[#c4c7c5] w-1 h-1 rounded-full mx-1"></span>
            <p>{author} </p>
          </>
        )}
      </section>
    </article>
  );
};
export default NewsArticle;

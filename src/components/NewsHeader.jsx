const NewsHeader = ({ onSearchChange, category, onCategoryChange }) => {
  const handleInputChange = (e) => {
    onSearchChange(e.target.value);
  };

  return (
    <section className="bg-[#1f1f1f] text-white px-5 py-3 flex flex-col items-center justify-between gap-4 sm:flex-row">
      <h1 className="text-3xl">News Feed</h1>
      <form className="bg-[#3C4043] flex items-center p-2 rounded-lg">
        <svg
          className="fill-[#BDC1C6]"
          focusable="false"
          height="24px"
          viewBox="0 0 24 24"
          width="24px"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20.49,19l-5.73-5.73C15.53,12.2,16,10.91,16,9.5C16,5.91,13.09,3,9.5,3S3,5.91,3,9.5C3,13.09,5.91,16,9.5,16 c1.41,0,2.7-0.47,3.77-1.24L19,20.49L20.49,19z M5,9.5C5,7.01,7.01,5,9.5,5S14,7.01,14,9.5S11.99,14,9.5,14S5,11.99,5,9.5z"></path>
          <path d="M0,0h24v24H0V0z" fill="none"></path>
        </svg>
        <input
          className="bg-transparent outline-0"
          type="search"
          onChange={handleInputChange}
        />
      </form>
      <select
        value={category}
        onChange={onCategoryChange}
        className="bg-[#3C4043] text-white p-2 rounded-lg w-[216px]"
      >
        <option value="general">General</option>
        <option value="business">Business</option>
        <option value="entertainment">Entertainment</option>
        <option value="health">Health</option>
        <option value="science">Science</option>
        <option value="sports">Sports</option>
        <option value="technology">Technology</option>
      </select>
    </section>
  );
};
export default NewsHeader;

import { useEffect, useState, useRef } from 'react';
import './App.css';
import Video from './components/Video';

function App() {
  const [loading, setLoading] = useState(false);
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('mostLiked');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);

  const debounceTimeout = useRef(null);

  const fetchYoutubeVideos = async () => {
    let baseUrl = 'https://api.freeapi.app/api/v1/public/youtube/videos?limit=12';
    page && (baseUrl += `&page=${page}`);
    debouncedQuery && (baseUrl += `&query=${debouncedQuery}`);
    sortBy && (baseUrl += `&sortBy=${sortBy}`);

    try {
      setLoading(true);
      const response = await fetch(baseUrl);
      const data = await response.json();

      if (data.success) {
        const apiData = data.data;
        const { nextPage, previousPage, data: videos } = apiData;

        setVideos(videos);
        setHasNextPage(nextPage);
        setHasPrevPage(previousPage);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1); // Reset to page 1 when query changes
    }, 2000); // 2 seconds debounce
  }, [query]);

  useEffect(() => {
    fetchYoutubeVideos();
  }, [page, debouncedQuery, sortBy]);

  return (
    <div className="app">
      <header className="header">
        <div className="search-container">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos..."
            className="search-input"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="mostLiked">Most Liked</option>
            <option value="mostViewed">Most Viewed</option>
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </header> 
      {loading && <div className="loading">Loading videos...</div>}
      <div className="videos-container">
        {videos.map((video) => (
          <Video key={video.id} video={video} />
        ))}
      </div>
      <div className="pagination">
        {hasPrevPage && (
          <button onClick={() => setPage(page - 1)} className="page-btn">
            Previous
          </button>
        )}
        <span className="page-info">Page {page}</span>
        {hasNextPage && (
          <button onClick={() => setPage(page + 1)} className="page-btn">
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

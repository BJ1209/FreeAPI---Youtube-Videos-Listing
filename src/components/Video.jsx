import React from 'react';

function Video({ video }) {
  const { snippet, statistics, contentDetails } = video.items;

  console.log(video);


  const thumbnail = snippet.thumbnails.high?.url || snippet.thumbnails.medium?.url || snippet.thumbnails.default?.url;
  const title = snippet.title;
  const channel = snippet.channelTitle;
  const published = new Date(snippet.publishedAt).toLocaleDateString();
  const views = parseInt(statistics.viewCount).toLocaleString();
  const likes = parseInt(statistics.likeCount).toLocaleString();
  const duration = parseDuration(contentDetails.duration);

  function parseDuration(dur) {
    const match = dur.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    const hours = match[1] ? parseInt(match[1]) : 0;
    const mins = match[2] ? parseInt(match[2]) : 0;
    const secs = match[3] ? parseInt(match[3]) : 0;
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  return (
    <div className="video-card">
      <div className="thumbnail-container">
        <img src={thumbnail} alt={title} className="thumbnail" />
        <span className="duration">{duration}</span>
      </div>
      <div className="video-info">
        <h3 className="video-title">{title}</h3>
        <p className="channel-name">{channel}</p>
        <p className="video-stats">{views} views • {likes} likes • {published}</p>
      </div>
    </div>
  );
}

export default Video;
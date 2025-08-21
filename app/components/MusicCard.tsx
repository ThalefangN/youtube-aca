import React from 'react';

interface MusicCardProps {
  title: string;
  channelTitle?: string;
  thumbnail?: string;
  videoUrl?: string;
}

const MusicCard: React.FC<MusicCardProps> = ({ title, channelTitle, thumbnail, videoUrl }) => {
  return (
    <div className="music-card" style={{ border: '1px solid #ccc' }}>
      {thumbnail && <img src={thumbnail} alt={title} style={{ width: '120px', height: '90px', objectFit: 'cover' }} />}
      <div>
        <h3>{title}</h3>
        {channelTitle && <p>{channelTitle}</p>}
        {videoUrl && <a href={videoUrl} target="_blank" rel="noopener noreferrer">Open on YouTube</a>}
      </div>
    </div>
  );
};

export default MusicCard;



import MusicCard from './MusicCard';

interface MusicListProps {
  items: {
    id: { videoId: string };
    snippet: {
      title: string;
      channelTitle?: string;
      thumbnails?: { medium?: { url?: string } };
    };
  }[];
}

export default function MusicList({ items }: MusicListProps) {
  if (!items.length) {
    return <p>No results to display.</p>;
  }

  return (
    <div className="music-list">
      {items.map((item, index) => {
        const videoUrl = item.id?.videoId ? `https://www.youtube.com/watch?v=${item.id.videoId}` : undefined;
        const thumbnail = item.snippet?.thumbnails?.medium?.url;
        return (
          <MusicCard
            key={`${item.id.videoId || index}`}
            title={item.snippet.title}
            channelTitle={item.snippet.channelTitle}
            thumbnail={thumbnail}
            videoUrl={videoUrl}
          />
        );
      })}
    </div>
  );
}



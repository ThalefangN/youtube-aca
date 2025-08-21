import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MusicList from '../components/MusicList';

interface MusicItem {
  id: { videoId: string };
  snippet: {
    title: string;
    channelTitle?: string;
    thumbnails?: { medium?: { url?: string } };
  };
}

export default function Home() {
  const [items, setItems] = useState<MusicItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/music?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setItems(data.items || []);
    } catch (err) {
      console.error(err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>YouTube Music Search</h1>
      <SearchBar onSearch={handleSearch} />
      {loading ? <p>Loading...</p> : <MusicList items={items} />}
    </div>
  );
}

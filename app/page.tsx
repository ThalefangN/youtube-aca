'use client';
import './style.css';
import { useState } from 'react';
import SearchBar from './components/SearchBar';
import MusicList from './components/MusicList';

interface MusicItem {
  id: { videoId: string };
  snippet: {
    title: string;
    channelTitle?: string;
    thumbnails?: { medium?: { url?: string } };
  };
}

export default function Page() {
  const [items, setItems] = useState<MusicItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      setError('Please enter a song, artist, or album.');
      setItems([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/music?q=${encodeURIComponent(trimmedQuery)}`);

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData?.error || 'Network response was not ok');
      }

      const data = await res.json();

      const results = (data.items || []).filter((item: MusicItem) =>
        item.snippet?.title?.toLowerCase().includes(trimmedQuery.toLowerCase())
      );

      if (results.length === 0) {
        setError('No results found.');
        setItems([]);
      } else {
        setItems(results);
      }
    } catch (err: unknown) {
      console.error(err);
      // Type narrowing to safely access message
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>YouTube Music Search</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <MusicList items={items} />}
    </div>
  );
}

'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image';
import { Badge } from "@/components/ui/badge";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard-sidebar";
import DashboardHeader from "@/components/dashboard-header";

interface Song {
  id: string;
  title: string;
  lyrics: string;
  audio_url: string;
  style: string;
  created_at: string;
  is_cover: boolean;
  duration: number;
  params_used: string;
  image_url: string | null;
}

export default function MusicPage() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [showLyrics, setShowLyrics] = useState<{ [key: string]: boolean }>({});

  const supabase = createClientComponentClient();

  useEffect(() => {
    async function fetchSongs() {
      try {
        const { data, error } = await supabase
          .from('songs')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        setSongs(data || []);
      } catch (err) {
        console.error('Error fetching songs:', err);
        setError('Failed to load songs');
      } finally {
        setLoading(false);
      }
    }

    fetchSongs();
  }, [supabase]);

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handlePlay = (songId: string) => {
    if (currentlyPlaying === songId) {
      setCurrentlyPlaying(null);
      const audio = document.getElementById(`audio-${songId}`) as HTMLAudioElement;
      audio.pause();
    } else {
      if (currentlyPlaying) {
        const previousAudio = document.getElementById(`audio-${currentlyPlaying}`) as HTMLAudioElement;
        previousAudio.pause();
      }
      setCurrentlyPlaying(songId);
      const audio = document.getElementById(`audio-${songId}`) as HTMLAudioElement;
      audio.play();
    }
  };

  const toggleLyrics = (songId: string) => {
    setShowLyrics(prev => ({
      ...prev,
      [songId]: !prev[songId]
    }));
  };

  const content = (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <Card className="border-purple-500/30 bg-purple-900/20 text-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-bold text-green-400">Music Library</CardTitle>
          <CardDescription className="text-purple-300">Browse and manage all songs</CardDescription>
        </CardHeader>
        <CardContent>
          {loading && <div className="text-purple-300">Loading songs...</div>}
          {error && <div className="text-red-500">{error}</div>}
          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {songs.map((song) => (
                <Card 
                  key={song.id} 
                  className="group border-purple-500/30 bg-purple-950/50 overflow-hidden hover:border-purple-400/50"
                >
                  <div className="relative aspect-video w-full">
                    {song.image_url ? (
                      <Image
                        src={song.image_url}
                        alt={song.title}
                        fill
                        className="object-cover transition-all group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-purple-900/50 flex items-center justify-center">
                        <span className="text-purple-300">No image available</span>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h2 className="text-xl font-semibold text-white mb-1">{song.title}</h2>
                        <p className="text-purple-300 text-sm">Style: {song.style}</p>
                        <p className="text-purple-300 text-sm">Duration: {formatDuration(song.duration)}</p>
                      </div>
                      {song.is_cover && (
                        <Badge variant="outline" className="border-purple-500 bg-purple-500/20 text-purple-300">
                          Cover
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex gap-2 mb-3">
                      <button
                        onClick={() => handlePlay(song.id)}
                        className="bg-purple-800/50 hover:bg-purple-700/50 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        {currentlyPlaying === song.id ? 'Pause' : 'Play'}
                      </button>
                      <button
                        onClick={() => toggleLyrics(song.id)}
                        className="bg-purple-800/50 hover:bg-purple-700/50 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        {showLyrics[song.id] ? 'Hide Lyrics' : 'Show Lyrics'}
                      </button>
                    </div>

                    {showLyrics[song.id] && (
                      <div className="mb-3">
                        <h3 className="text-white font-semibold mb-2">Lyrics:</h3>
                        <p className="text-purple-300 whitespace-pre-line">{song.lyrics}</p>
                      </div>
                    )}

                    <audio
                      id={`audio-${song.id}`}
                      src={song.audio_url}
                      onEnded={() => setCurrentlyPlaying(null)}
                      className="hidden"
                    />

                    <div className="text-purple-300 text-sm">
                      Created: {format(new Date(song.created_at), 'MMM d, yyyy')}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <SidebarProvider>
      <div 
        className="flex h-screen w-full overflow-hidden"
        style={{
          backgroundImage: 'url("/images/ppnew2.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'relative',
        }}
      >
        <div 
          className="absolute inset-0 bg-background/10"
          style={{ backdropFilter: 'blur(1px)' }}
        ></div>
        <div className="flex w-full h-full" style={{ position: 'relative', zIndex: 1 }}>
          <DashboardSidebar />
          <div className="flex flex-1 flex-col overflow-hidden">
            <DashboardHeader />
            <main className="flex-1 overflow-auto">
              {content}
            </main>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

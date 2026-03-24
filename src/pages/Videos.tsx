import { useState, useEffect, useRef } from 'react';
import { Heart, Share2, Bookmark } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Video } from '../types';

export default function Videos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      const { data, error } = await supabase
        .from('videos')
        .select('*, user:profiles(full_name, profile_picture)')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setVideos(data || []);
    } catch (error) {
      console.error('Error loading videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY > 0) {
      setCurrentIndex((prev) => Math.min(prev + 1, videos.length - 1));
    } else {
      setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg">No videos available</p>
          <p className="text-gray-500 text-sm mt-2">Videos will appear here soon</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onWheel={handleScroll}
      className="h-full overflow-hidden bg-black"
    >
      <div
        className="transition-transform duration-300 h-full"
        style={{
          transform: `translateY(-${currentIndex * 100}vh)`,
        }}
      >
        {videos.map((video) => (
          <div
            key={video.id}
            className="h-full w-full relative bg-black flex flex-col"
          >
            <div className="flex-1 bg-gradient-to-b from-blue-500/20 to-purple-500/20 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-6xl mb-4">🎬</div>
                  <p className="text-lg font-semibold">{video.title}</p>
                  <p className="text-gray-300 text-sm mt-2 line-clamp-2">{video.description}</p>
                </div>
              </div>
              {video.thumbnail_url && (
                <img
                  src={video.thumbnail_url}
                  alt={video.title}
                  className="w-full h-full object-cover absolute"
                />
              )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-end gap-4 mb-4">
                <div className="flex-1">
                  <p className="text-white font-bold text-sm">{video.title}</p>
                  <p className="text-gray-300 text-xs line-clamp-1">{video.description}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">
                    {video.user?.full_name?.[0] || 'U'}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex flex-col items-center gap-2 group">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-red-500/40 transition-colors">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white text-xs">{video.likes_count}</span>
                </button>

                <button className="flex flex-col items-center gap-2 group">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/40 transition-colors">
                    <Share2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white text-xs">Share</span>
                </button>

                <button className="flex flex-col items-center gap-2 group">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-yellow-500/40 transition-colors">
                    <Bookmark className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white text-xs">Save</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-24 right-4 text-white text-xs bg-black/50 rounded-full px-3 py-1">
        {currentIndex + 1} / {videos.length}
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect, useRef } from 'react';
import { useMusic } from '@/context/MusicContext';

interface Song {
  id: string;
  title: string;
  url: string;
  duration: string;
}

export default function DynamicSongSlider() {
  const [allSongs, setAllSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Slider div ko DOM me control karne ke liye ref
  const sliderRef = useRef<HTMLDivElement>(null);
  const { currentTrack, playtrack } = useMusic();

  // Cloudinary se saare gane fetch karna
  useEffect(() => {
    async function fetchSongs() {
      try {
        const res = await fetch('/api/songs');
        const data = await res.json();
        if (Array.isArray(data)) {
          // Gano ko fetch karte hi randomly mix karlo
          setAllSongs([...data].sort(() => 0.5 - Math.random()));
        }
      } catch (err) {
        console.error("Songs fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSongs();
  }, []);

  // Slider Navigation Logic (Left aur Right scroll karne ke liye)
  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      
      // Kitna scroll karna h? Jitni screen par jagah dikh rhi h uska 40% scroll kro
      const scrollAmount = clientWidth * 0.4; 
      
      const newScrollPosition = direction === 'left' 
        ? scrollLeft - scrollAmount 
        : scrollLeft + scrollAmount;

      sliderRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth' // Isse smooth gliding animation aayegi
      });
    }
  };

  if (loading) return <div className="text-center p-10 text-white">Loading Your Mix...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto relative group">
      
      {/* Header aur Controls */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white tracking-wide">Trending Tracks</h2>
        
        {/* Navigation Buttons (Hamesha visible Controls) */}
        <div className="flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center border border-gray-700/50 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-lg">arrow_back_ios_new</span>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center border border-gray-700/50 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-lg">arrow_forward_ios</span>
          </button>
        </div>
      </div>

      {/* Main Slider Container */}
      <div 
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto scrollbar-none scroll-smooth pb-4 px-1"
        style={{ scrollbarWidth: 'none' }} // Firefox ke liye scrollbar chupani
      >
        {allSongs.map((song) => (
          <div 
            key={song.id} 
            onClick={() => playtrack(song)}
            // w-[160px] sm:w-[190px] lagaya taaki har card slider me ek fix horizontal size ka dikhe
            className={`w-[160px] sm:w-[190px] shrink-0 p-4 rounded-xl transition-all duration-300 group cursor-pointer border relative ${
              currentTrack?.id === song.id 
                ? 'bg-blue-950/60 border-blue-500' 
                : 'bg-gray-800/40 hover:bg-gray-700/80 border-gray-700/40'
            }`}
          >
            {/* Song Cover Visual */}
            <div className="bg-gradient-to-br from-indigo-600 to-blue-900 w-full aspect-square rounded-lg mb-3 flex items-center justify-center relative overflow-hidden shadow-lg">
              <span className="material-symbols-outlined text-4xl text-white/80 group-hover:scale-110 transition-transform duration-300">
                {currentTrack?.id === song.id ? 'graphic_eq' : 'music_note'}
              </span>
              
              {/* Play / Equalizer Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl text-blue-400 bg-white rounded-full p-1 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {currentTrack?.id === song.id ? 'pause_circle' : 'play_circle'}
                </span>
              </div>
            </div>

            {/* Meta Titles */}
            <h3 className="font-semibold text-white text-sm truncate">{song.title}</h3>
            <p className="text-gray-400 text-xs mt-1 truncate">MelodyStream Original</p>
          </div>
        ))}
      </div>
    </div>
  );
}
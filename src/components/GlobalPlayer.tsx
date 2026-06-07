"use client";
import { useMusic } from '@/context/MusicContext';

export default function GlobalPlayer() {
  const { currentTrack } = useMusic();

  // Agar koi gaana select nahi hua hai, toh player ko screen par mat dikhao
  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/90 border-t border-gray-800 p-4 flex flex-col md:flex-row items-center justify-between gap-4 z-50 backdrop-blur-md shadow-2xl px-8">
      
      {/* Left Section: Song Title */}
      <div className="flex items-center gap-3 w-full md:w-1/4">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-lg">
          <span className="material-symbols-outlined text-white text-xl animate-spin-slow">music_note</span>
        </div>
        <div className="truncate">
          <p className="font-bold text-sm text-white truncate">{currentTrack.title}</p>
          <p className="text-gray-400 text-xs">Playing from MelodyStream</p>
        </div>
      </div>

      {/* Center Section: Core Audio HTML Element */}
      <div className="w-full md:w-2/4 flex justify-center">
        <audio 
          src={currentTrack.url} 
          controls 
          autoPlay 
          className="w-full max-w-xl accent-blue-500 h-9"
        />
      </div>

      {/* Right Section: Visual indicator */}
      <div className="hidden md:flex items-center justify-end gap-2 w-full md:w-1/4 text-blue-400">
        <span className="material-symbols-outlined text-sm animate-pulse">graphic_eq</span>
        <span className="text-xs font-semibold uppercase tracking-wider">High Quality Stream</span>
      </div>

    </div>
  );
}
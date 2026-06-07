import React from 'react';
import Link from 'next/link';

function Footer() {
  return (
    <footer className='text-white bg-Nav mt-auto p-8 rounded-t-xl border-t border-gray-800'>
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6'>
        
        {/* Left Side: Logo & Copyright */}
        <div className='flex flex-col items-center md:items-start gap-2'>
          <div className='flex items-center gap-2'>
            <span className="material-symbols-outlined text-2xl text-blue-400">
              music_note
            </span>
            <span className='font-bold text-xl tracking-wide'>MelodyStream</span>
          </div>
          <p className='text-xs text-gray-400'>
            © {new Date().getFullYear()} MelodyStream. All rights reserved.
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className='flex gap-6 text-sm text-gray-300'>
          <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <Link href="/Playlist" className="hover:text-blue-400 transition-colors">Playlist</Link>
          <Link href="/About" className="hover:text-blue-400 transition-colors">About Us</Link>
          <a href="#privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
        </div>

        {/* Right Side: Quick Action or Socials */}
        <div className='flex items-center gap-4 text-gray-400'>
          <span className="text-sm">Connect with us:</span>
          
          {/* Example Social Icons using Google Symbols */}
          <a href="#facebook" className="hover:text-blue-400 transition-all transform hover:scale-110">
            <span className="material-symbols-outlined text-xl">share</span>
          </a>
          <a href="#favorite" className="hover:text-red-400 transition-all transform hover:scale-110">
            <span className="material-symbols-outlined text-xl">favorite</span>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

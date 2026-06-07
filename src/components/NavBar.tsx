import React from 'react'

function NavBar() {
  return (
    <>
      <div className='text-white bg-Nav flex justify-around items-center p-3 rounded-xl'>
        {/* Logo and Music Icon */}
        <div className='flex items-center gap-2 '>
          <span className="material-symbols-outlined text-2xl text-blue-700">
            music_note
          </span>
          <h1 className='font-bold text-2xl'>MelodyStream</h1>
        </div>

        {/* Navigation Links */}
        {/* <div className='flex gap-6'>
          <a href="/">Home</a>
          <a href="/Playlist">Playlist</a>
          <a href="/About">About Us</a>
        </div> */}

        {/* Search Bar with Icon */}
        {/* <div className='relative flex items-center'>
          <span className="material-symbols-outlined absolute left-3 text-gray-400 text-xl pointer-events-none">
            search
          </span>
          <input 
            type="text" 
            placeholder='Search'
            className='bg-gray-700 rounded-lg pl-10 pr-4 py-1.5 focus:outline-none w-48'
          />
        </div> */}

        {/* Create Playlist with Add Icon */}
        {/* <div className='flex items-center gap-1.5 cursor-pointer hover:text-blue-400 transition-colors'>
          <span className="material-symbols-outlined text-xl">
            add_circle
          </span>
          <span>Create Playlist</span>
        </div> */}

        {/* Login/Register Button */}
        {/* <div>
          <button className='bg-blue-950 p-3 rounded-xl hover:brightness-140 hover:scale-95 delay-100 duration-200 cursor-pointer'>
            Login/Register
          </button>
        </div> */}
        
      </div>
    </>
  )
}

export default NavBar
'use client'

import React,{useState,createContext, useContext} from "react"

interface Song{
    title:string,
    id:string,
    duration:string,
    url:string
}

//Context k andr pass hone wale data ki type

interface MusicContextType {
    currentTrack: Song | null,
    playtrack : (track:Song) => void
}

const MusicContext = createContext<MusicContextType | undefined>(undefined)

export function MusicProvider ({children}:{children:React.ReactNode}){

    const [currentTrack,setCurrentTrack] = useState<Song | null>(null)

    const playtrack = (track:Song)=>{
        setCurrentTrack(track)
    }

   return(
     <MusicContext.Provider
    value={{currentTrack,playtrack}}
    >
          {children}
    </MusicContext.Provider>
   )
}

export const useMusic = ()=>{
   const context =  useContext(MusicContext)
   if(!context) throw new Error('useMusic must be used within a MusicContext')
    return context
}
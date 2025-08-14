"use client"

import { useState, useEffect } from "react"
import { TerminalHeader } from "@/components/terminal-header"
import { VideoPlayer } from "@/components/video-player"
import { EphemerisDisplay } from "@/components/ephemeris-display"

// Datos de ejemplo de efemérides musicales (en una app real vendrían de una API)
const musicEphemeris = [
  {
    date: "2024-01-01",
    title: "Nace Hank Williams",
    description: "El 17 de septiembre de 1923 nace Hank Williams, legendario cantante de country estadounidense.",
    videoId: "V4na3arRKfE", // "I'm So Lonesome I Could Cry"
    year: "1923",
  },
  {
    date: "2024-01-02",
    title: "Muere Elvis Presley",
    description: "El 16 de agosto de 1977 muere Elvis Presley, el Rey del Rock and Roll.",
    videoId: "e2qG5uwDCW4", // "Suspicious Minds"
    year: "1977",
  },
  {
    date: "2024-01-03",
    title: "Nace David Bowie",
    description: "El 8 de enero de 1947 nace David Bowie, icono del rock y la experimentación musical.",
    videoId: "iYYRH4apXDo", // "Space Oddity"
    year: "1947",
  },
]

export default function Home() {
  const [currentEphemeris, setCurrentEphemeris] = useState(musicEphemeris[0])
  const [isLoading, setIsLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    // Simular carga inicial
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    // Actualizar hora cada segundo
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)

    // Seleccionar efeméride basada en el día del año
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24),
    )
    const ephemerisIndex = dayOfYear % musicEphemeris.length
    setCurrentEphemeris(musicEphemeris[ephemerisIndex])

    return () => {
      clearTimeout(timer)
      clearInterval(timeInterval)
    }
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-green-400 font-mono flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/20 to-black animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-green-900/5 via-transparent to-green-900/5 animate-gradient-shift"></div>

        <div className="text-center relative z-10">
          <div className="text-2xl mb-4">MUSIC EPHEMERIS TERMINAL v1.0</div>
          <div className="flex items-center justify-center space-x-1">
            <span>Loading</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-75"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-150"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/10 to-black"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-green-900/3 via-transparent to-green-900/3 animate-gradient-shift"></div>
      <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-green-900/2 to-transparent animate-gradient-pulse"></div>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-green-900/5 to-transparent blur-xl"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-green-900/5 to-transparent blur-xl"></div>

      <div className="relative z-10">
        <TerminalHeader currentTime={currentTime} />

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <EphemerisDisplay ephemeris={currentEphemeris} />
          <VideoPlayer videoId={currentEphemeris.videoId} />

          <div className="mt-8 border border-green-400 p-4 backdrop-blur-sm bg-black/50">
            <div className="text-green-300 mb-2">$ system_info</div>
            <div className="text-sm space-y-1">
              <div>• Daily music ephemeris loaded</div>
              <div>• Video player initialized</div>
              <div>• Terminal interface active</div>
              <div>• Next update: tomorrow at 00:00</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

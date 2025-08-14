"use client"

import { useState } from "react"

interface VideoPlayerProps {
  videoId: string
}

export function VideoPlayer({ videoId }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    setIsPlaying(true)
  }

  return (
    <div className="mb-8">
      <div className="border border-green-400 p-4">
        <div className="text-green-300 text-sm mb-4">$ youtube_player --load --video_id={videoId}</div>

        <div className="aspect-video bg-black border border-green-400 relative">
          {!isPlaying ? (
            <div
              className="absolute inset-0 flex items-center justify-center cursor-pointer hover:bg-green-400/10 transition-colors"
              onClick={handlePlay}
            >
              <div className="text-center">
                <div className="text-6xl text-green-400 mb-4">▶</div>
                <div className="text-green-300">Click to load video</div>
                <div className="text-green-500 text-sm mt-2">ID: {videoId}</div>
              </div>
            </div>
          ) : (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="border border-green-400"
            />
          )}
        </div>

        <div className="mt-4 text-sm text-green-300">
          <div>• Video loaded from YouTube API</div>
          <div>• Playback controls available</div>
          <div>• Full screen mode supported</div>
        </div>
      </div>
    </div>
  )
}

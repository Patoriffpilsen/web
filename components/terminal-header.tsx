interface TerminalHeaderProps {
  currentTime: string
}

export function TerminalHeader({ currentTime }: TerminalHeaderProps) {
  return (
    <div className="border-b border-green-400 p-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="text-green-300">●</div>
          <span className="text-xl">MUSIC EPHEMERIS TERMINAL</span>
        </div>
        <div className="text-green-300 text-sm">{currentTime || new Date().toLocaleTimeString()}</div>
      </div>
      <div className="mt-2 text-sm text-green-300">user@music-terminal:~$ daily_ephemeris --today</div>
    </div>
  )
}

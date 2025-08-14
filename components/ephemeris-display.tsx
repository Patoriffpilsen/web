interface Ephemeris {
  title: string
  description: string
  year: string
  date: string
}

interface EphemerisDisplayProps {
  ephemeris: Ephemeris
}

export function EphemerisDisplay({ ephemeris }: EphemerisDisplayProps) {
  return (
    <div className="mb-8">
      <div className="border border-green-400 p-6">
        <div className="text-green-300 text-sm mb-2">[{new Date().toLocaleDateString()}] EPHEMERIS_DATA.LOG</div>

        <div className="text-2xl text-green-400 mb-4 font-bold">{ephemeris.title}</div>

        <div className="text-green-300 mb-4 leading-relaxed">{ephemeris.description}</div>

        <div className="flex space-x-6 text-sm">
          <div>
            <span className="text-green-500">YEAR:</span> {ephemeris.year}
          </div>
          <div>
            <span className="text-green-500">STATUS:</span> ACTIVE
          </div>
          <div>
            <span className="text-green-500">TYPE:</span> MUSIC_HISTORY
          </div>
        </div>
      </div>
    </div>
  )
}

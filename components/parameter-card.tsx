interface ParameterProps {
  label: string
  value: string
  unit: string
  status: "Normal" | "Sedang" | "Buruk"
  idealRange: string
  sensorId: string
}

export function ParameterCard({ label, value, unit, status, idealRange, sensorId }: ParameterProps) {
  const statusColor = {
    Normal: "text-status-normal bg-status-normal/10 border-status-normal/30",
    Sedang: "text-status-sedang bg-status-sedang/10 border-status-sedang/30",
    Buruk: "text-status-buruk bg-status-buruk/10 border-status-buruk/30",
  }[status]

  return (
    <div className="bg-card border-2 border-border rounded-xl p-5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all group cursor-pointer">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-foreground uppercase tracking-wider">{label}</span>
        <span
          className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border ${statusColor}`}
        >
          {status}
        </span>
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-4xl font-black tracking-tight">{value}</span>
        <span className="text-sm text-muted-foreground font-medium">{unit}</span>
      </div>

      <p className="text-[11px] text-muted-foreground mb-4 font-mono bg-muted/30 px-2 py-1 rounded">
        Ideal: {idealRange}
      </p>

      <a
        href={`#tren-${sensorId}`}
        className="flex items-center justify-center gap-2 text-[11px] font-bold text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/20 px-3 py-2 rounded-lg transition-all group-hover:scale-105"
      >
        <span>Lihat Tren</span>
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  )
}

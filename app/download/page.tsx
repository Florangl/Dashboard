import { Sidebar } from "@/components/sidebar"
import { Download, Database, Activity, Calendar } from "lucide-react"

export default function DownloadPage() {
  const fullSensorData = [
    { period: "Harian", description: "Data lengkap semua sensor 24 jam terakhir", format: "CSV", icon: "📅" },
    {
      period: "Mingguan",
      description: "Data lengkap semua sensor 7 hari terakhir",
      format: "CSV",
      icon: "📊",
    },
    {
      period: "Bulanan",
      description: "Data lengkap semua sensor 30 hari terakhir",
      format: "CSV",
      icon: "📈",
    },
  ]

  const perSensorData = [
    { sensor: "Amonia", unit: "mg/L", color: "bg-chart-1" },
    { sensor: "pH", unit: "", color: "bg-chart-2" },
    { sensor: "Dissolved Oxygen", unit: "mg/L", color: "bg-chart-3" },
    { sensor: "Temperature", unit: "°C", color: "bg-chart-4" },
    { sensor: "TDS", unit: "ppm", color: "bg-chart-5" },
    { sensor: "Turbidity", unit: "NTU", color: "bg-primary" },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar active="download" />
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Updated header with new title and description */}
        <header className="mb-8 pb-6 border-b border-border">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-5 h-5 text-primary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Data Export Center</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase mb-1">Download Data</h1>
          <p className="text-muted-foreground text-sm">
            Unduh dataset sensor kualitas air untuk analisis offline dan pelaporan.
          </p>
        </header>

        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-7 bg-primary rounded-full" />
            <div>
              <h2 className="text-lg font-bold uppercase tracking-wider">Data Full Sensor</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                Download semua parameter sekaligus
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fullSensorData.map((item) => (
              <div
                key={item.period}
                className="bg-card border-2 border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                </div>

                <h3 className="font-black text-xl uppercase tracking-tight mb-2">{item.period}</h3>
                <p className="text-[11px] text-muted-foreground leading-relaxed mb-4">{item.description}</p>

                <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-4 font-mono bg-muted/30 px-2 py-1.5 rounded">
                  <span>Format:</span>
                  <span className="font-bold">{item.format}</span>
                </div>

                <div className="grid grid-cols-1">
                  <button className="flex items-center justify-center gap-2 px-3 py-3 rounded-lg bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-bold hover:bg-green-500/20 transition-all border border-green-500/20">
                    <Download className="w-3.5 h-3.5" /> Download CSV
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* New section for per-sensor data downloads */}
        <section className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-7 bg-primary rounded-full" />
            <div>
              <h2 className="text-lg font-bold uppercase tracking-wider">Data Per Sensor (Harian)</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                Download data sensor individual 24 jam terakhir
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {perSensorData.map((item, idx) => (
              <div
                key={item.sensor}
                className="bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <div>
                      <h3 className="font-bold text-sm uppercase tracking-wider">{item.sensor}</h3>
                      {item.unit && <p className="text-[9px] text-muted-foreground font-mono">Unit: {item.unit}</p>}
                    </div>
                  </div>
                  <Activity className="w-4 h-4 text-muted-foreground" />
                </div>

                <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-4 font-mono bg-muted/30 px-2 py-1.5 rounded">
                  <span>Periode: 24 Jam</span>
                  <span className="font-bold">~48 Records</span>
                </div>

                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-all group-hover:scale-105">
                  <Download className="w-3.5 h-3.5" /> Download CSV
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

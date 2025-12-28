import { Sidebar } from "@/components/sidebar"
import { ParameterCard } from "@/components/parameter-card"
import { Clock, RefreshCcw } from "lucide-react"

export default function DashboardPage() {
  const sensors = [
    { id: "amonia", label: "Amonia", value: "0.02", unit: "mg/L", status: "Normal" as const, ideal: "< 0.05 mg/L" },
    { id: "ph", label: "pH", value: "7.8", unit: "", status: "Normal" as const, ideal: "7.5 – 8.5" },
    {
      id: "do",
      label: "Dissolved Oxygen",
      value: "6.2",
      unit: "mg/L",
      status: "Normal" as const,
      ideal: "≥ 6 mg/L",
    },
    { id: "temp", label: "Temperature", value: "27.0", unit: "°C", status: "Normal" as const, ideal: "26 – 28 °C" },
    { id: "tds", label: "TDS", value: "450", unit: "ppm", status: "Normal" as const, ideal: "300 – 600 ppm" },
    { id: "turbidity", label: "Turbidity", value: "3.2", unit: "NTU", status: "Normal" as const, ideal: "< 5 NTU" },
  ]

  return (
    <div className="flex min-h-screen bg-background font-sans">
      <Sidebar active="dashboard" />

      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-start mb-8 pb-6 border-b border-border">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-status-normal animate-pulse" />
              <span className="text-[10px] font-bold text-status-normal uppercase tracking-widest">
                Realtime Monitoring Active
              </span>
            </div>
            <h1 className="text-4xl font-black tracking-tighter uppercase mb-1">Dashboard Multipond Lobster</h1>
            <p className="text-muted-foreground text-sm flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" /> Update terakhir: 28 Des 2025, 10:45 WIB
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <RefreshCcw className="w-3.5 h-3.5" /> Refresh Data
            </button>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border">
              <img src="/it-del-logo.png" alt="IT Del" className="w-6 h-6 object-contain" />
              <div className="border-l border-border pl-2">
                <p className="text-[9px] font-bold leading-tight">IT Del</p>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-12">
          <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <div className="w-1 h-6 bg-primary rounded-full" />
            Parameter Kualitas Air
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sensors.map((sensor) => (
              <ParameterCard
                key={sensor.id}
                label={sensor.label}
                value={sensor.value}
                unit={sensor.unit}
                status={sensor.status}
                idealRange={sensor.ideal}
                sensorId={sensor.id}
              />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <div className="w-1 h-6 bg-primary rounded-full" />
            Status Actuator
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Aerator", status: "ON" },
              { name: "Pompa Air", status: "ON" },
              { name: "Filter", status: "OFF" },
            ].map((actuator) => (
              <div
                key={actuator.name}
                className="bg-card border-2 border-border rounded-xl p-6 flex items-center justify-between hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-4 h-4 rounded-full ${actuator.status === "ON" ? "bg-actuator-on" : "bg-actuator-off"} shadow-lg ${actuator.status === "ON" ? "shadow-actuator-on/50 animate-pulse" : "shadow-actuator-off/50"}`}
                  />
                  <div>
                    <p className="font-bold text-sm">{actuator.name}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {actuator.status === "ON" ? "Beroperasi" : "Tidak Aktif"}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs ${actuator.status === "ON" ? "bg-actuator-on/10 text-actuator-on border border-actuator-on/30" : "bg-actuator-off/10 text-actuator-off border border-actuator-off/30"}`}
                >
                  {actuator.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <div className="w-1 h-6 bg-primary rounded-full" />
            Tren Parameter (24 Jam Terakhir)
          </h2>

          <div className="space-y-6">
            {sensors.map((sensor, idx) => (
              <div key={sensor.id} id={`tren-${sensor.id}`} className="scroll-mt-8">
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="text-xs font-black text-primary">{idx + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider">{sensor.label}</h3>
                        <p className="text-[10px] text-muted-foreground">
                          Nilai saat ini:{" "}
                          <span className="font-mono font-bold">
                            {sensor.value} {sensor.unit}
                          </span>{" "}
                          • Status: <span className="font-bold text-status-normal">{sensor.status}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {["1H", "6H", "24H"].map((period, i) => (
                        <button
                          key={period}
                          className={`px-3 py-1.5 rounded text-[10px] font-bold transition-all ${i === 2 ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground hover:bg-muted"}`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-[200px] w-full bg-background/50 rounded-lg flex items-end gap-0.5 p-4 overflow-hidden relative border border-border/50">
                    {Array.from({ length: 48 }).map((_, i) => {
                      const baseHeight = 30 + Math.sin(i / 3) * 20
                      const variation = Math.random() * 15
                      const height = baseHeight + variation
                      return (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-primary/60 to-primary/30 rounded-t-sm transition-all hover:from-primary hover:to-primary/70 cursor-pointer"
                          style={{ height: `${height}%` }}
                          title={`Data point ${i + 1}`}
                        />
                      )
                    })}
                    <div className="absolute bottom-3 left-3 text-[9px] font-mono text-muted-foreground bg-background/80 px-2 py-1 rounded border border-border">
                      00:00
                    </div>
                    <div className="absolute bottom-3 right-3 text-[9px] font-mono text-muted-foreground bg-background/80 px-2 py-1 rounded border border-border">
                      23:59
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[10px] text-muted-foreground">
                    <p>
                      <span className="font-bold">Min:</span> {(Number.parseFloat(sensor.value) - 0.5).toFixed(2)}{" "}
                      {sensor.unit}
                    </p>
                    <p>
                      <span className="font-bold">Avg:</span> {sensor.value} {sensor.unit}
                    </p>
                    <p>
                      <span className="font-bold">Max:</span> {(Number.parseFloat(sensor.value) + 0.5).toFixed(2)}{" "}
                      {sensor.unit}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

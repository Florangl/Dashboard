import { LayoutDashboard, Download, Droplets } from "lucide-react"

export function Sidebar({ active = "dashboard" }: { active?: string }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/", id: "dashboard" },
    { name: "Download Data", icon: Download, href: "/download", id: "download" },
  ]

  return (
    <aside className="w-64 border-r border-border h-screen flex flex-col sticky top-0 bg-background/50 backdrop-blur-md">
      <div className="p-6 flex items-center gap-3 border-b border-border">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
          <Droplets className="text-white w-6 h-6" />
        </div>
        <div>
          <h2 className="font-black text-base tracking-tight uppercase">MULTIPOND</h2>
          <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-wider">Lobster Monitoring</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        <p className="px-2 mb-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Main Menu</p>
        {menuItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all ${
              active === item.id
                ? "bg-primary/10 text-primary font-bold"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground font-medium"
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </a>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-border bg-card/30">
        <div className="flex items-center gap-3 px-3 py-3 rounded-lg bg-secondary/30 border border-border/50">
          <div className="w-10 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center border border-border shadow-sm">
            <img src="/it-del-logo.png" alt="IT Del" className="w-full h-full object-contain" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-bold leading-tight">Institut Teknologi Del</p>
            <p className="text-[8px] text-muted-foreground uppercase tracking-wider leading-tight mt-0.5">
              Tugas Akhir
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

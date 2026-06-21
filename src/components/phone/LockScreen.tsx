import { usePhone } from "@/lib/phone/store";
import { Lock, ChevronRight, Camera, Flashlight } from "lucide-react";
import { useState } from "react";

const wallpapers: Record<string, string> = {
  noir: "radial-gradient(circle at 30% 20%, #1f1f22 0%, #050505 60%)",
  ember: "radial-gradient(circle at 70% 80%, #3a0d0a 0%, #050505 70%)",
  ocean: "radial-gradient(circle at 50% 0%, #0a1f2e 0%, #020308 70%)",
  void: "linear-gradient(180deg, #0b0b0d 0%, #000 100%)",
};

export function LockScreen() {
  const { state, dispatch, now } = usePhone();
  const [dragY, setDragY] = useState(0);
  const wp = wallpapers[state.settings.wallpaper] ?? wallpapers.noir;

  const date = new Date(now);
  const dateStr = date.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  const top3 = state.notifications.slice(0, 3);

  return (
    <div
      className="absolute inset-0 z-20 flex flex-col"
      style={{ background: wp, transform: `translateY(-${dragY}px)`, transition: "transform .3s ease-out" }}
    >
      {/* dot overlay for direction texture */}
      <div className="pointer-events-none absolute inset-0 opacity-30 dot-grid" />

      <div className="relative z-10 flex flex-1 flex-col items-center px-6 pt-24">
        <Lock className="size-4 text-foreground/50" />
        <p className="mt-12 text-sm text-foreground/70">{dateStr}</p>
        <h1 className="font-mono text-[88px] font-extrabold leading-none tracking-tighter text-foreground">
          {time}
        </h1>

        {/* mini widget row */}
        <div className="mt-10 grid w-full grid-cols-2 gap-3">
          <div className="phone-glass rounded-2xl p-3">
            <p className="font-mono text-[9px] uppercase tracking-widest text-phone-muted">Weather</p>
            <p className="mt-1 font-mono text-sm font-bold text-foreground">18°C · Rain</p>
          </div>
          <div className="phone-glass rounded-2xl p-3">
            <p className="font-mono text-[9px] uppercase tracking-widest text-phone-muted">Bank</p>
            <p className="mt-1 font-mono text-sm font-bold text-foreground">
              ${(state.balance).toLocaleString()}
            </p>
          </div>
        </div>

        {/* notifications */}
        <div className="mt-6 w-full space-y-2">
          {top3.map((n) => (
            <div key={n.id} className="phone-glass animate-slide-up-fade rounded-2xl p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-phone-accent">{n.app}</span>
                <span className="font-mono text-[9px] text-phone-muted">{relTime(n.timestamp, now)}</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-foreground">{n.title}</p>
              <p className="text-[11px] text-foreground/70">{n.body}</p>
            </div>
          ))}
        </div>

        {/* unlock hint */}
        <div className="mt-auto mb-12 flex w-full items-center justify-between">
          <button
            className="grid size-12 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 text-foreground/80 hover:bg-white/10"
            aria-label="Flashlight"
          >
            <Flashlight className="size-5" />
          </button>
          <button
            onClick={() => dispatch({ type: "UNLOCK" })}
            onMouseDown={() => setDragY(40)}
            onMouseUp={() => setDragY(0)}
            className="flex items-center gap-2 text-foreground/70 hover:text-foreground"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest">Slide to unlock</span>
            <ChevronRight className="size-3" />
          </button>
          <button
            className="grid size-12 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 text-foreground/80 hover:bg-white/10"
            aria-label="Camera"
          >
            <Camera className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function relTime(t: number, now: number) {
  const diff = Math.floor((now - t) / 1000);
  if (diff < 60) return "now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}d`;
}

import { useState } from "react";
import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { AppHeader } from "../widgets/AppHeader";
import { Search, MapPin, Navigation, Star } from "lucide-react";

export function GpsApp() {
  const { state } = usePhone();
  const { setWaypoint } = usePhoneActions();
  const [q, setQ] = useState("");

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Maps" />
      {/* fake map */}
      <div className="relative mx-4 h-44 overflow-hidden rounded-2xl ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black" />
        <div className="absolute inset-0 dot-grid opacity-50" />
        <svg className="absolute inset-0 size-full" viewBox="0 0 200 100" preserveAspectRatio="none">
          <path d="M0,40 Q50,20 100,50 T200,30" stroke="#ff4132" strokeWidth="0.8" fill="none" opacity="0.7" />
          <path d="M0,70 Q60,90 120,60 T200,80" stroke="#666" strokeWidth="0.5" fill="none" />
          <path d="M50,0 Q60,40 30,60 T80,100" stroke="#444" strokeWidth="0.5" fill="none" />
        </svg>
        <MapPin className="absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 text-phone-accent drop-shadow-[0_0_8px_rgba(255,65,50,0.6)]" />
      </div>

      <div className="mt-4 px-4">
        <div className="phone-glass flex items-center gap-2 rounded-full px-3 py-2">
          <Search className="size-3.5 text-phone-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search location"
            className="flex-1 bg-transparent text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 flex-1 overflow-y-auto px-3 pb-12 scrollbar-hidden">
        <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-widest text-phone-muted">Saved</p>
        <div className="space-y-1">
          {state.savedLocations.map((l) => (
            <button
              key={l.id}
              onClick={() => setWaypoint(l.coords)}
              className="flex w-full items-center gap-3 rounded-xl px-2 py-3 hover:bg-foreground/5"
            >
              <span className="grid size-9 place-items-center rounded-full bg-phone-accent/15 text-phone-accent">
                <Star className="size-4" />
              </span>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-foreground">{l.label}</p>
                <p className="font-mono text-[10px] text-phone-muted">
                  X {l.coords.x.toFixed(1)} · Y {l.coords.y.toFixed(1)}
                </p>
              </div>
              <Navigation className="size-4 text-phone-muted" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useEffect } from "react";
import { usePhone } from "@/lib/phone/store";
import { Battery, Signal, Wifi } from "lucide-react";

export function StatusBar({ minimal = false }: { minimal?: boolean }) {
  const { state, now } = usePhone();
  const time = new Date(now).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

  return (
    <div className="absolute inset-x-0 top-0 z-30 flex h-10 items-center justify-between px-7 pt-2 text-[11px] font-semibold text-foreground">
      <span className="font-mono tracking-tight">{time}</span>
      {!minimal && (
        <div className="flex items-center gap-1.5">
          {state.settings.airplane ? (
            <span className="font-mono text-[9px] uppercase tracking-widest text-phone-muted">Airplane</span>
          ) : (
            <>
              <Signal className="size-3" />
              {state.settings.wifi && <Wifi className="size-3" />}
              <span className="font-mono text-[9px]">87</span>
              <Battery className="size-3.5" />
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function HomeBar({ onSwipeUp }: { onSwipeUp?: () => void }) {
  useEffect(() => {
    // could attach gesture handlers — keep visual for now
  }, []);
  return (
    <button
      onClick={onSwipeUp}
      aria-label="Home"
      className="absolute bottom-2 left-1/2 z-40 h-1 w-32 -translate-x-1/2 rounded-full bg-foreground/40 transition hover:bg-foreground/60"
    />
  );
}

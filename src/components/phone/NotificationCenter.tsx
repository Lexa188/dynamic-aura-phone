import { usePhone } from "@/lib/phone/store";
import { X } from "lucide-react";

export function NotificationCenter() {
  const { state, dispatch, now } = usePhone();
  if (!state.notificationCenter) return null;

  return (
    <div
      onClick={() => dispatch({ type: "TOGGLE_NC" })}
      className="absolute inset-0 z-50 flex flex-col bg-black/70 backdrop-blur-2xl animate-slide-up-fade"
    >
      <div className="mt-14 px-4" onClick={(e) => e.stopPropagation()}>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-phone-muted">Notifications</p>
        <div className="space-y-2">
          {state.notifications.length === 0 && (
            <p className="text-center font-mono text-[10px] uppercase tracking-widest text-phone-muted">
              All caught up
            </p>
          )}
          {state.notifications.map((n) => (
            <div key={n.id} className="phone-glass rounded-2xl p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-phone-accent">{n.app}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] text-phone-muted">{rel(n.timestamp, now)}</span>
                  <button
                    onClick={() => dispatch({ type: "DISMISS_NOTIFICATION", id: n.id })}
                    aria-label="Dismiss"
                  >
                    <X className="size-3 text-phone-muted" />
                  </button>
                </div>
              </div>
              <p className="mt-1 text-xs font-semibold text-foreground">{n.title}</p>
              <p className="text-[11px] text-foreground/70">{n.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function rel(t: number, now: number) {
  const d = Math.floor((now - t) / 1000);
  if (d < 60) return "now";
  if (d < 3600) return `${Math.floor(d / 60)}m`;
  if (d < 86400) return `${Math.floor(d / 3600)}h`;
  return `${Math.floor(d / 86400)}d`;
}

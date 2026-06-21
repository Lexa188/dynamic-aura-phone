import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { Phone, PhoneOff, Music as MusicIcon, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Dynamic Island — collapses to a pill, expands to show:
 * - active call timer
 * - playing track
 * - generic notification (when neither)
 */
export function DynamicIsland() {
  const { state, dispatch, now } = usePhone();
  const { endCall, acceptCall } = usePhoneActions();
  const [mode, setMode] = useState<"idle" | "call" | "music">("idle");

  useEffect(() => {
    if (state.call.active) setMode("call");
    else if (state.music.playing) setMode("music");
    else setMode("idle");
  }, [state.call.active, state.music.playing]);

  const expanded = mode !== "idle";

  return (
    <div
      className={
        "absolute left-1/2 top-3 z-40 -translate-x-1/2 select-none rounded-full bg-black/95 ring-1 ring-white/5 transition-all duration-300 ease-out animate-island-expand " +
        (expanded ? "h-10 px-3" : "h-7 w-28")
      }
      style={{ minWidth: expanded ? 200 : undefined }}
    >
      {mode === "idle" && null}

      {mode === "call" && state.call.contact && (
        <div className="flex h-full items-center gap-2 text-[11px] text-white">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-medium">{state.call.contact.name}</span>
          {state.call.direction === "active" && state.call.startedAt && (
            <span className="font-mono text-[10px] text-white/60">{formatDuration(now - state.call.startedAt)}</span>
          )}
          <div className="ml-auto flex items-center gap-1">
            {state.call.direction === "incoming" && (
              <button
                onClick={acceptCall}
                className="grid size-6 place-items-center rounded-full bg-emerald-500 text-black"
                aria-label="Accept"
              >
                <Phone className="size-3" />
              </button>
            )}
            <button
              onClick={endCall}
              className="grid size-6 place-items-center rounded-full bg-rose-500 text-white"
              aria-label="Hang up"
            >
              <PhoneOff className="size-3" />
            </button>
          </div>
        </div>
      )}

      {mode === "music" && state.music.current && (
        <div className="flex h-full items-center gap-2 text-[11px] text-white">
          <MusicIcon className="size-3 text-phone-accent" />
          <span className="max-w-[110px] truncate font-medium">{state.music.current.title}</span>
          <button
            onClick={() => dispatch({ type: "MUSIC_SET", patch: { playing: !state.music.playing } })}
            className="ml-auto grid size-6 place-items-center rounded-full bg-white/10 text-white"
            aria-label="Toggle play"
          >
            {state.music.playing ? <Pause className="size-3" /> : <Play className="size-3" />}
          </button>
        </div>
      )}
    </div>
  );
}

function formatDuration(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60);
  const ss = s % 60;
  return `${m.toString().padStart(2, "0")}:${ss.toString().padStart(2, "0")}`;
}

import { useState } from "react";
import { usePhone } from "@/lib/phone/store";
import { AppHeader } from "../widgets/AppHeader";
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Search, Volume2, Headphones, Radio } from "lucide-react";
import { PhoneNUI } from "@/lib/phone/nui";

export function MusicApp() {
  const { state, dispatch } = usePhone();
  const [tab, setTab] = useState<"player" | "search">("player");
  const [query, setQuery] = useState("");
  const m = state.music;
  const cur = m.current;
  const pct = cur ? (m.progress / cur.duration) * 100 : 0;

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Music" subtitle={`${m.mode} mode`} />

      {/* tab */}
      <div className="mx-4 flex gap-1 rounded-full bg-foreground/5 p-1">
        {(["player", "search"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={"flex-1 rounded-full py-1.5 font-mono text-[10px] uppercase tracking-widest " + (tab === t ? "bg-phone-accent text-white" : "text-phone-muted")}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "player" && cur && (
        <div className="flex flex-1 flex-col items-center px-6 pt-8 pb-6">
          <div className="grid aspect-square w-full max-w-[220px] place-items-center rounded-3xl bg-gradient-to-br from-phone-accent/30 to-zinc-900 ring-1 ring-white/5 dot-grid">
            <Radio className="size-16 text-phone-accent/80" />
          </div>
          <h2 className="mt-6 text-lg font-bold text-foreground">{cur.title}</h2>
          <p className="font-mono text-[10px] uppercase tracking-widest text-phone-muted">{cur.artist}</p>

          {/* progress */}
          <div className="mt-6 w-full">
            <div className="h-1 w-full overflow-hidden rounded-full bg-foreground/10">
              <div className="h-full bg-phone-accent" style={{ width: pct + "%" }} />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[9px] text-phone-muted">
              <span>{fmt(m.progress)}</span>
              <span>{fmt(cur.duration)}</span>
            </div>
          </div>

          {/* controls */}
          <div className="mt-6 flex items-center gap-6">
            <button
              onClick={() => dispatch({ type: "MUSIC_SET", patch: { shuffle: !m.shuffle } })}
              className={"grid size-9 place-items-center rounded-full " + (m.shuffle ? "bg-phone-accent/15 text-phone-accent" : "text-phone-muted")}
            >
              <Shuffle className="size-4" />
            </button>
            <button
              onClick={() => {
                const i = m.queue.findIndex((t) => t.id === cur.id);
                const prev = m.queue[Math.max(0, i - 1)];
                dispatch({ type: "MUSIC_SET", patch: { current: prev, progress: 0 } });
                PhoneNUI.musicControl("prev");
              }}
              className="text-foreground"
            >
              <SkipBack className="size-6" />
            </button>
            <button
              onClick={() => {
                dispatch({ type: "MUSIC_SET", patch: { playing: !m.playing } });
                PhoneNUI.musicControl(m.playing ? "pause" : "resume");
              }}
              className="grid size-14 place-items-center rounded-full bg-phone-accent text-white"
            >
              {m.playing ? <Pause className="size-6" /> : <Play className="size-6" />}
            </button>
            <button
              onClick={() => {
                const i = m.queue.findIndex((t) => t.id === cur.id);
                const next = m.queue[Math.min(m.queue.length - 1, i + 1)];
                dispatch({ type: "MUSIC_SET", patch: { current: next, progress: 0 } });
                PhoneNUI.musicControl("next");
              }}
              className="text-foreground"
            >
              <SkipForward className="size-6" />
            </button>
            <button
              onClick={() => dispatch({ type: "MUSIC_SET", patch: { loop: !m.loop } })}
              className={"grid size-9 place-items-center rounded-full " + (m.loop ? "bg-phone-accent/15 text-phone-accent" : "text-phone-muted")}
            >
              <Repeat className="size-4" />
            </button>
          </div>

          {/* volume + mode */}
          <div className="mt-6 w-full space-y-3">
            <div className="phone-glass flex items-center gap-3 rounded-2xl px-3 py-2">
              <Volume2 className="size-4 text-phone-muted" />
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={m.volume}
                onChange={(e) => dispatch({ type: "MUSIC_SET", patch: { volume: parseFloat(e.target.value) } })}
                className="flex-1 accent-phone-accent"
              />
            </div>
            <button
              onClick={() => dispatch({ type: "MUSIC_SET", patch: { mode: m.mode === "private" ? "proximity" : "private" } })}
              className="phone-glass flex w-full items-center justify-between rounded-2xl px-4 py-3"
            >
              <span className="flex items-center gap-2 text-xs text-foreground">
                <Headphones className="size-4" /> Audio mode
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-phone-accent">{m.mode}</span>
            </button>
          </div>
        </div>
      )}

      {tab === "search" && (
        <div className="px-4 pt-3 pb-12 flex-1 overflow-y-auto scrollbar-hidden">
          <div className="phone-glass flex items-center gap-2 rounded-full px-3 py-2">
            <Search className="size-3.5 text-phone-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search YouTube"
              className="flex-1 bg-transparent text-xs text-foreground focus:outline-none"
            />
          </div>
          <div className="mt-3 space-y-1">
            {m.queue.filter((t) => !query || t.title.toLowerCase().includes(query.toLowerCase()) || t.artist.toLowerCase().includes(query.toLowerCase())).map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  dispatch({ type: "MUSIC_SET", patch: { current: t, playing: true, progress: 0 } });
                  PhoneNUI.musicPlay(t.id);
                  setTab("player");
                }}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-foreground/5"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-foreground/10">
                  <Radio className="size-4 text-phone-accent" />
                </span>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-foreground">{t.title}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-phone-muted">{t.artist}</p>
                </div>
                <span className="font-mono text-[10px] text-phone-muted">{fmt(t.duration)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function fmt(sec: number) {
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
}

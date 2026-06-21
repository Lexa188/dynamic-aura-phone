import { useState } from "react";
import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { Phone as PhoneIcon, PhoneOff, Mic, MicOff, Volume2, VolumeX, Delete, Star, ArrowDownLeft, ArrowUpRight, PhoneMissed } from "lucide-react";
import { AppHeader } from "../widgets/AppHeader";

type Tab = "recents" | "favorites" | "contacts" | "keypad";

export function PhoneApp() {
  const { state } = usePhone();
  const { startCall, endCall, acceptCall } = usePhoneActions();
  const { dispatch, now } = usePhone();
  const [tab, setTab] = useState<Tab>("recents");
  const [dial, setDial] = useState("");

  // active call overlay
  if (state.call.active) {
    return <CallOverlay onAccept={acceptCall} onEnd={endCall} onMute={() => dispatch({ type: "TOGGLE_MUTE" })} onSpk={() => dispatch({ type: "TOGGLE_SPEAKER" })} now={now} />;
  }

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Phone" />
      <div className="flex-1 overflow-y-auto px-4 pb-24 scrollbar-hidden">
        {tab === "recents" && (
          <div className="space-y-1">
            {state.calls.map((c) => (
              <button
                key={c.id}
                onClick={() => startCall({ name: c.name, number: c.number })}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-3 hover:bg-foreground/5"
              >
                <span className={"grid size-9 place-items-center rounded-full " + (c.direction === "missed" ? "bg-rose-500/15 text-rose-400" : c.direction === "outgoing" ? "bg-sky-500/15 text-sky-400" : "bg-emerald-500/15 text-emerald-400")}>
                  {c.direction === "missed" ? <PhoneMissed className="size-4" /> : c.direction === "outgoing" ? <ArrowUpRight className="size-4" /> : <ArrowDownLeft className="size-4" />}
                </span>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-foreground">{c.name}</p>
                  <p className="font-mono text-[10px] text-phone-muted">{c.number}</p>
                </div>
                <span className="font-mono text-[10px] text-phone-muted">{rel(c.timestamp, now)}</span>
              </button>
            ))}
          </div>
        )}

        {tab === "favorites" && (
          <div className="grid grid-cols-3 gap-3 pt-2">
            {state.contacts.filter((c) => c.favorite).map((c) => (
              <button
                key={c.id}
                onClick={() => startCall({ name: c.name, number: c.number })}
                className="phone-glass flex flex-col items-center gap-2 rounded-2xl p-4"
              >
                <span className="grid size-12 place-items-center rounded-full bg-phone-accent/15 text-phone-accent ring-1 ring-phone-accent/30 text-sm font-bold">
                  {initials(c.name)}
                </span>
                <span className="text-[11px] font-semibold text-foreground">{c.name.split(" ")[0]}</span>
                <Star className="size-3 fill-phone-warn text-phone-warn" />
              </button>
            ))}
          </div>
        )}

        {tab === "contacts" && (
          <div className="space-y-1 pt-2">
            {state.contacts.map((c) => (
              <button
                key={c.id}
                onClick={() => startCall({ name: c.name, number: c.number })}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-foreground/5"
              >
                <span className="grid size-9 place-items-center rounded-full bg-foreground/10 text-xs font-bold text-foreground">
                  {initials(c.name)}
                </span>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-foreground">{c.name}</p>
                  <p className="font-mono text-[10px] text-phone-muted">{c.number}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {tab === "keypad" && (
          <div className="flex flex-col items-center pt-4">
            <div className="h-12 text-center font-mono text-2xl tracking-widest text-foreground">{dial || "—"}</div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {["1","2","3","4","5","6","7","8","9","*","0","#"].map((k) => (
                <button
                  key={k}
                  onClick={() => setDial(dial + k)}
                  className="phone-glass grid size-16 place-items-center rounded-full font-mono text-xl font-bold text-foreground active:scale-95"
                >
                  {k}
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-6">
              <button onClick={() => setDial(dial.slice(0, -1))} className="grid size-12 place-items-center rounded-full bg-foreground/10 text-foreground">
                <Delete className="size-5" />
              </button>
              <button
                onClick={() => dial && startCall({ name: dial, number: dial })}
                className="grid size-16 place-items-center rounded-full bg-emerald-500 text-black"
                aria-label="Call"
              >
                <PhoneIcon className="size-7" />
              </button>
              <div className="size-12" />
            </div>
          </div>
        )}
      </div>

      {/* tab bar */}
      <div className="phone-glass-strong absolute inset-x-3 bottom-6 flex justify-around rounded-full p-1 ring-1 ring-white/5">
        {(["recents","favorites","contacts","keypad"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={"rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-widest " + (tab === t ? "bg-phone-accent text-white" : "text-phone-muted")}
          >
            {t === "recents" ? "Recent" : t === "favorites" ? "Fav" : t === "contacts" ? "All" : "Dial"}
          </button>
        ))}
      </div>
    </div>
  );
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}
function rel(t: number, now: number) {
  const d = Math.floor((now - t) / 1000);
  if (d < 60) return "now";
  if (d < 3600) return `${Math.floor(d / 60)}m`;
  if (d < 86400) return `${Math.floor(d / 3600)}h`;
  return `${Math.floor(d / 86400)}d`;
}

function CallOverlay({ onAccept, onEnd, onMute, onSpk, now }: { onAccept: () => void; onEnd: () => void; onMute: () => void; onSpk: () => void; now: number }) {
  const { state } = usePhone();
  const c = state.call;
  const dur = c.startedAt ? Math.floor((now - c.startedAt) / 1000) : 0;
  const mm = Math.floor(dur / 60).toString().padStart(2, "0");
  const ss = (dur % 60).toString().padStart(2, "0");

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center bg-gradient-to-b from-zinc-900 to-black px-6 pt-24 text-foreground">
      <div className="grid size-32 place-items-center rounded-full bg-phone-accent/15 ring-1 ring-phone-accent/30 text-3xl font-bold text-phone-accent">
        {c.contact ? initials(c.contact.name) : "?"}
      </div>
      <h2 className="mt-6 text-2xl font-semibold">{c.contact?.name}</h2>
      <p className="mt-1 font-mono text-xs text-phone-muted">{c.contact?.number}</p>
      <p className="mt-6 font-mono text-sm text-phone-accent">
        {c.direction === "incoming" ? "Incoming call…" : c.direction === "outgoing" ? "Calling…" : `${mm}:${ss}`}
      </p>

      <div className="mt-auto mb-12 grid w-full grid-cols-3 gap-6 px-6">
        <button onClick={onMute} className={"flex flex-col items-center gap-2 rounded-2xl py-4 " + (c.muted ? "bg-phone-accent/20 text-phone-accent" : "phone-glass text-foreground/80")}>
          {c.muted ? <MicOff className="size-6" /> : <Mic className="size-6" />}
          <span className="font-mono text-[9px] uppercase tracking-widest">Mute</span>
        </button>
        {c.direction === "incoming" ? (
          <button onClick={onAccept} className="flex flex-col items-center gap-2 rounded-2xl bg-emerald-500 py-4 text-black">
            <PhoneIcon className="size-6" />
            <span className="font-mono text-[9px] uppercase tracking-widest">Accept</span>
          </button>
        ) : (
          <div />
        )}
        <button onClick={onSpk} className={"flex flex-col items-center gap-2 rounded-2xl py-4 " + (c.speaker ? "bg-phone-accent/20 text-phone-accent" : "phone-glass text-foreground/80")}>
          {c.speaker ? <Volume2 className="size-6" /> : <VolumeX className="size-6" />}
          <span className="font-mono text-[9px] uppercase tracking-widest">Speaker</span>
        </button>
      </div>

      <button onClick={onEnd} className="mb-16 grid size-16 place-items-center rounded-full bg-rose-500 text-white">
        <PhoneOff className="size-7" />
      </button>
    </div>
  );
}

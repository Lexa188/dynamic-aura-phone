import { usePhone, usePhoneActions, type FrameStyle } from "@/lib/phone/store";
import { StatusBar, HomeBar } from "./StatusBar";
import { DynamicIsland } from "./DynamicIsland";
import { LockScreen } from "./LockScreen";
import { HomeScreen } from "./HomeScreen";
import { ControlCenter } from "./ControlCenter";
import { NotificationCenter } from "./NotificationCenter";
import { Multitasking } from "./Multitasking";
import { PhoneApp } from "./apps/PhoneApp";
import { MessagesApp } from "./apps/MessagesApp";
import { ContactsApp } from "./apps/ContactsApp";
import { ValetApp } from "./apps/ValetApp";
import { MusicApp } from "./apps/MusicApp";
import { CameraApp, GalleryApp } from "./apps/CameraApp";
import { BankApp } from "./apps/BankApp";
import { GpsApp } from "./apps/GpsApp";
import { SettingsApp } from "./apps/SettingsApp";
import { PlaceholderApp } from "./apps/PlaceholderApp";
import { ChevronUp, Square, Power } from "lucide-react";

const frameStyles: Record<FrameStyle, { rounded: string; bezel: string; border: string }> = {
  titan: { rounded: "rounded-[52px]", bezel: "border-[10px]", border: "border-zinc-800" },
  android: { rounded: "rounded-[40px]", bezel: "border-[8px]", border: "border-zinc-700" },
  minimal: { rounded: "rounded-[60px]", bezel: "border-[6px]", border: "border-zinc-900" },
  retro: { rounded: "rounded-[24px]", bezel: "border-[12px]", border: "border-zinc-800" },
};

export function PhoneShell() {
  const { state, dispatch } = usePhone();
  const { goHome } = usePhoneActions();
  const fs = frameStyles[state.settings.frame];

  if (!state.open) {
    // Floating launcher button (acts like keybind in FiveM — F1/M)
    return (
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        <button
          onClick={() => dispatch({ type: "OPEN" })}
          className="phone-glass-strong group flex items-center gap-2 rounded-full px-4 py-2.5 text-foreground hover:bg-phone-accent/15"
        >
          <Power className="size-4 text-phone-accent" />
          <span className="font-mono text-[10px] uppercase tracking-widest">Open phone</span>
        </button>
        <span className="font-mono text-[9px] uppercase tracking-widest text-phone-muted">[F1] in FiveM</span>
      </div>
    );
  }

  return (
    <div
      className={
        "fixed bottom-6 right-6 z-50 select-none " +
        (state.settings.theme === "light" ? "light-theme" : "")
      }
    >
      <div className={"relative bg-zinc-950 shadow-2xl ring-1 ring-white/10 " + fs.rounded + " " + fs.bezel + " " + fs.border}
        style={{ width: 360, height: 740 }}
      >
        {/* side buttons (visual) */}
        <div className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l-md bg-zinc-700" />
        <div className="absolute -left-[3px] top-40 h-12 w-[3px] rounded-l-md bg-zinc-700" />
        <div className="absolute -left-[3px] top-56 h-12 w-[3px] rounded-l-md bg-zinc-700" />
        <div className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r-md bg-zinc-700" />

        {/* screen */}
        <div className={"relative h-full w-full overflow-hidden bg-phone-bg " + (fs.rounded === "rounded-[52px]" ? "rounded-[42px]" : fs.rounded === "rounded-[40px]" ? "rounded-[32px]" : fs.rounded === "rounded-[60px]" ? "rounded-[54px]" : "rounded-[12px]")}>
          <StatusBar />

          {state.locked ? <LockScreen /> : <ActiveScreen />}

          <DynamicIsland />

          {/* Top edge swipe → notification/control */}
          {!state.locked && (
            <div className="absolute inset-x-0 top-0 z-30 flex">
              <button
                onClick={() => dispatch({ type: "TOGGLE_NC" })}
                aria-label="Notifications"
                className="h-12 flex-1"
              />
              <button
                onClick={() => dispatch({ type: "TOGGLE_CC" })}
                aria-label="Control center"
                className="h-12 flex-1"
              />
            </div>
          )}

          <NotificationCenter />
          <ControlCenter />
          <Multitasking />

          {/* gesture bar buttons */}
          {!state.locked && (
            <div className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-center gap-3 pb-2">
              <button
                onClick={() => dispatch({ type: "TOGGLE_MULTITASKING" })}
                className="grid size-7 place-items-center rounded-full bg-foreground/10 text-foreground/70"
                aria-label="Recent apps"
              >
                <Square className="size-3" />
              </button>
              <button
                onClick={goHome}
                aria-label="Home"
                className="h-1 w-32 rounded-full bg-foreground/40 hover:bg-foreground/60"
              />
              <button
                onClick={() => dispatch({ type: "LOCK" })}
                className="grid size-7 place-items-center rounded-full bg-foreground/10 text-foreground/70"
                aria-label="Lock"
              >
                <ChevronUp className="size-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* close phone */}
      <button
        onClick={() => dispatch({ type: "CLOSE" })}
        className="mt-3 mx-auto block rounded-full bg-foreground/5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-phone-muted hover:bg-foreground/10"
      >
        Close [Esc]
      </button>

      <ShareContactPrompt />
    </div>
  );
}

function ActiveScreen() {
  const { state } = usePhone();
  if (!state.currentApp) return <HomeScreen />;
  switch (state.currentApp) {
    case "phone":
      return <PhoneApp />;
    case "messages":
      return <MessagesApp />;
    case "contacts":
      return <ContactsApp />;
    case "valet":
      return <ValetApp />;
    case "music":
      return <MusicApp />;
    case "camera":
      return <CameraApp />;
    case "gallery":
      return <GalleryApp />;
    case "bank":
      return <BankApp />;
    case "gps":
      return <GpsApp />;
    case "settings":
      return <SettingsApp />;
    default:
      return <PlaceholderApp id={state.currentApp} />;
  }
}

function ShareContactPrompt() {
  const { state, dispatch } = usePhone();
  if (!state.shareRequest) return null;
  return (
    <div className="absolute inset-0 z-[60] grid place-items-center bg-black/60 backdrop-blur">
      <div className="phone-glass-strong w-[280px] rounded-2xl p-5 text-center">
        <p className="font-mono text-[10px] uppercase tracking-widest text-phone-muted">Incoming share</p>
        <h3 className="mt-2 text-base font-bold text-foreground">{state.shareRequest.contact.name}</h3>
        <p className="font-mono text-xs text-phone-muted">{state.shareRequest.contact.number}</p>
        <p className="mt-2 text-[11px] text-phone-muted">From {state.shareRequest.from}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={() => dispatch({ type: "SHARE_REQUEST", payload: null })}
            className="rounded-xl bg-foreground/10 py-2 text-xs text-foreground"
          >
            Decline
          </button>
          <button
            onClick={() => {
              const r = state.shareRequest!;
              dispatch({
                type: "ADD_CONTACT",
                contact: { id: `c-${Date.now()}`, name: r.contact.name, number: r.contact.number },
              });
              dispatch({ type: "SHARE_REQUEST", payload: null });
            }}
            className="rounded-xl bg-phone-accent py-2 text-xs font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

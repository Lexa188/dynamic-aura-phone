import { usePhone } from "@/lib/phone/store";
import { Plane, Wifi, Bluetooth, Music, Flashlight, Camera, Moon, Sun } from "lucide-react";

export function ControlCenter() {
  const { state, dispatch } = usePhone();
  if (!state.controlCenter) return null;
  const s = state.settings;

  const tile = (
    label: string,
    icon: React.ReactNode,
    active: boolean,
    onClick: () => void,
    big = false,
  ) => (
    <button
      onClick={onClick}
      className={
        "flex flex-col items-start gap-2 rounded-3xl p-4 ring-1 transition " +
        (active
          ? "bg-phone-accent/20 ring-phone-accent/40 text-phone-accent"
          : "phone-glass text-foreground/80") +
        (big ? " col-span-2" : "")
      }
    >
      <span className="grid size-9 place-items-center rounded-full bg-foreground/10">{icon}</span>
      <span className="font-mono text-[9px] uppercase tracking-widest">{label}</span>
    </button>
  );

  return (
    <div
      onClick={() => dispatch({ type: "TOGGLE_CC" })}
      className="absolute inset-0 z-50 flex flex-col bg-black/60 backdrop-blur-2xl animate-slide-up-fade"
    >
      <div className="mt-14 px-4" onClick={(e) => e.stopPropagation()}>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-phone-muted">Control Center</p>
        <div className="grid grid-cols-4 gap-2">
          {tile("Airplane", <Plane className="size-4" />, s.airplane, () =>
            dispatch({ type: "UPDATE_SETTINGS", patch: { airplane: !s.airplane } }),
          )}
          {tile("WiFi", <Wifi className="size-4" />, s.wifi, () =>
            dispatch({ type: "UPDATE_SETTINGS", patch: { wifi: !s.wifi } }),
          )}
          {tile("Bluetooth", <Bluetooth className="size-4" />, s.bluetooth, () =>
            dispatch({ type: "UPDATE_SETTINGS", patch: { bluetooth: !s.bluetooth } }),
          )}
          {tile(
            s.theme === "dark" ? "Dark" : "Light",
            s.theme === "dark" ? <Moon className="size-4" /> : <Sun className="size-4" />,
            s.theme === "dark",
            () => dispatch({ type: "UPDATE_SETTINGS", patch: { theme: s.theme === "dark" ? "light" : "dark" } }),
          )}
        </div>

        {/* music tile */}
        <div className="phone-glass mt-3 rounded-3xl p-4">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-xl bg-phone-accent/15 text-phone-accent ring-1 ring-phone-accent/30">
              <Music className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {state.music.current?.title ?? "Nothing playing"}
              </p>
              <p className="truncate font-mono text-[10px] uppercase tracking-widest text-phone-muted">
                {state.music.current?.artist ?? "—"}
              </p>
            </div>
            <button
              onClick={() => dispatch({ type: "MUSIC_SET", patch: { playing: !state.music.playing } })}
              className="rounded-full bg-foreground/10 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground"
            >
              {state.music.playing ? "Pause" : "Play"}
            </button>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={s.volume}
            onChange={(e) =>
              dispatch({ type: "UPDATE_SETTINGS", patch: { volume: parseFloat(e.target.value) } })
            }
            className="mt-4 w-full accent-phone-accent"
          />
        </div>

        {/* quick shortcuts */}
        <div className="mt-3 grid grid-cols-4 gap-2">
          {tile("Torch", <Flashlight className="size-4" />, false, () => {})}
          {tile("Camera", <Camera className="size-4" />, false, () => {})}
        </div>
      </div>
    </div>
  );
}

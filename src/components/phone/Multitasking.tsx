import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { getApp } from "@/data/phone/apps";
import { X } from "lucide-react";

export function Multitasking() {
  const { state } = usePhone();
  const { openApp, closeApp, goHome } = usePhoneActions();
  if (!state.multitasking) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-xl animate-slide-up-fade">
      <div className="flex h-full flex-col">
        <p className="mt-14 px-6 font-mono text-[10px] uppercase tracking-widest text-phone-muted">
          {state.openApps.length} apps
        </p>

        <div className="flex flex-1 items-center gap-3 overflow-x-auto px-6 py-6 scrollbar-hidden">
          {state.openApps.length === 0 && (
            <p className="m-auto font-mono text-[10px] uppercase tracking-widest text-phone-muted">
              No recent apps
            </p>
          )}
          {state.openApps.map((id) => {
            const app = getApp(id);
            const Icon = app.icon;
            return (
              <div key={id} className="flex flex-col items-center gap-3">
                <button
                  onClick={() => closeApp(id)}
                  className="grid size-7 place-items-center rounded-full bg-foreground/10 text-foreground/80"
                  aria-label="Close"
                >
                  <X className="size-3" />
                </button>
                <button
                  onClick={() => openApp(id)}
                  className="phone-glass-strong relative grid h-[380px] w-[200px] place-items-center overflow-hidden rounded-3xl ring-1 ring-white/10"
                >
                  <div className={"grid size-16 place-items-center rounded-[28%] ring-1 " + app.color}>
                    <Icon className="size-8" />
                  </div>
                  <span className="absolute bottom-4 font-mono text-[10px] uppercase tracking-widest text-foreground/80">
                    {app.name}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <button
          onClick={goHome}
          className="mx-auto mb-10 rounded-full bg-foreground/10 px-6 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground"
        >
          Home
        </button>
      </div>
    </div>
  );
}

import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { APPS, DOCK_APPS, HOME_PAGE_APPS, getApp } from "@/data/phone/apps";

export function HomeScreen() {
  const { state } = usePhone();
  const { openApp } = usePhoneActions();
  const wp = state.settings.wallpaper;

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      {/* wallpaper */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            wp === "ember"
              ? "radial-gradient(circle at 30% 100%, #2a0806 0%, #050505 70%)"
              : "radial-gradient(circle at 50% 0%, #16161a 0%, #050505 70%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-25 dot-grid" />

      {/* search pill */}
      <div className="relative mt-14 px-6">
        <div className="phone-glass mx-auto flex h-9 max-w-[80%] items-center justify-center rounded-full">
          <span className="font-mono text-[10px] uppercase tracking-widest text-phone-muted">Search apps</span>
        </div>
      </div>

      {/* app grid */}
      <div className="relative mt-6 grid flex-1 grid-cols-4 content-start gap-y-6 px-5 overflow-y-auto pb-32 scrollbar-hidden">
        {HOME_PAGE_APPS.map((id) => {
          const app = getApp(id);
          const Icon = app.icon;
          return (
            <button
              key={id}
              onClick={() => openApp(id)}
              className="flex flex-col items-center gap-1.5 group"
            >
              <div
                className={
                  "grid size-14 place-items-center rounded-[28%] ring-1 transition-transform group-active:scale-90 " +
                  app.color
                }
              >
                <Icon className="size-6" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-tight text-foreground/80">
                {app.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* dock */}
      <div className="absolute inset-x-3 bottom-6 z-20">
        <div className="phone-glass-strong flex items-center justify-around rounded-[28px] p-3">
          {DOCK_APPS.map((id) => {
            const app = getApp(id);
            const Icon = app.icon;
            return (
              <button
                key={id}
                onClick={() => openApp(id)}
                className={
                  "grid size-12 place-items-center rounded-[28%] ring-1 transition-transform active:scale-90 " +
                  app.color
                }
                aria-label={app.name}
              >
                <Icon className="size-5" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

void APPS;

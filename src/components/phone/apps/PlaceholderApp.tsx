import { AppHeader } from "../widgets/AppHeader";
import { getApp } from "@/data/phone/apps";
import type { AppId } from "@/lib/phone/store";
import { Sparkles } from "lucide-react";

export function PlaceholderApp({ id }: { id: AppId }) {
  const app = getApp(id);
  const Icon = app.icon;
  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title={app.name} />
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className={"grid size-20 place-items-center rounded-[28%] ring-1 " + app.color}>
          <Icon className="size-10" />
        </div>
        <h2 className="mt-6 text-xl font-bold text-foreground">{app.name}</h2>
        <p className="mt-2 max-w-[220px] text-xs text-phone-muted">
          Backend hook ready. Connect via NUI callback <span className="font-mono text-phone-accent">{id}:*</span> to populate this screen.
        </p>
        <div className="phone-glass mt-6 flex items-center gap-2 rounded-full px-3 py-1.5">
          <Sparkles className="size-3 text-phone-accent" />
          <span className="font-mono text-[9px] uppercase tracking-widest text-foreground">Placeholder</span>
        </div>
      </div>
    </div>
  );
}

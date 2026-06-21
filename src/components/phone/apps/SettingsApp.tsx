import { usePhone, type FrameStyle, type ThemeMode } from "@/lib/phone/store";
import { AppHeader } from "../widgets/AppHeader";
import { PhoneNUI } from "@/lib/phone/nui";

const wallpapers = [
  { id: "noir", label: "Noir", grad: "radial-gradient(circle at 30% 20%, #1f1f22 0%, #050505 60%)" },
  { id: "ember", label: "Ember", grad: "radial-gradient(circle at 70% 80%, #3a0d0a 0%, #050505 70%)" },
  { id: "ocean", label: "Ocean", grad: "radial-gradient(circle at 50% 0%, #0a1f2e 0%, #020308 70%)" },
  { id: "void", label: "Void", grad: "linear-gradient(180deg, #0b0b0d 0%, #000 100%)" },
];
const accents = ["#ff4132", "#10b981", "#3b82f6", "#a855f7", "#f59e0b", "#ec4899"];
const frames: { id: FrameStyle; label: string }[] = [
  { id: "titan", label: "Titan" },
  { id: "android", label: "Android" },
  { id: "minimal", label: "Minimal" },
  { id: "retro", label: "Retro" },
];

export function SettingsApp() {
  const { state, dispatch } = usePhone();
  const s = state.settings;

  const update = (patch: Partial<typeof s>) => {
    dispatch({ type: "UPDATE_SETTINGS", patch });
    PhoneNUI.saveSettings(patch as Record<string, unknown>);
  };

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Settings" />
      <div className="flex-1 space-y-5 overflow-y-auto px-4 pb-12 scrollbar-hidden">
        {/* Theme */}
        <Section title="Appearance">
          <Row label="Theme">
            <Toggle
              options={[
                { v: "dark", l: "Dark" },
                { v: "light", l: "Light" },
              ]}
              value={s.theme}
              onChange={(v) => update({ theme: v as ThemeMode })}
            />
          </Row>
          <Row label="Wallpaper" stacked>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {wallpapers.map((w) => (
                <button
                  key={w.id}
                  onClick={() => update({ wallpaper: w.id })}
                  className={"aspect-square rounded-xl ring-1 " + (s.wallpaper === w.id ? "ring-phone-accent" : "ring-white/10")}
                  style={{ background: w.grad }}
                  aria-label={w.label}
                />
              ))}
            </div>
          </Row>
          <Row label="Accent color" stacked>
            <div className="mt-2 flex flex-wrap gap-2">
              {accents.map((a) => (
                <button
                  key={a}
                  onClick={() => update({ accent: a })}
                  className={"size-7 rounded-full ring-1 " + (s.accent === a ? "ring-foreground" : "ring-white/10")}
                  style={{ backgroundColor: a }}
                  aria-label={a}
                />
              ))}
            </div>
          </Row>
          <Row label="Phone frame">
            <Toggle options={frames.map((f) => ({ v: f.id, l: f.label }))} value={s.frame} onChange={(v) => update({ frame: v as FrameStyle })} />
          </Row>
        </Section>

        <Section title="Connectivity">
          <SwitchRow label="Airplane mode" value={s.airplane} onChange={(v) => update({ airplane: v })} />
          <SwitchRow label="WiFi" value={s.wifi} onChange={(v) => update({ wifi: v })} />
          <SwitchRow label="Bluetooth" value={s.bluetooth} onChange={(v) => update({ bluetooth: v })} />
        </Section>

        <Section title="Sound">
          <Row label="Ringtone">
            <Toggle
              options={[
                { v: "classic", l: "Classic" },
                { v: "pulse", l: "Pulse" },
                { v: "void", l: "Void" },
              ]}
              value={s.ringtone}
              onChange={(v) => update({ ringtone: v })}
            />
          </Row>
          <Row label={`Volume · ${Math.round(s.volume * 100)}%`} stacked>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={s.volume}
              onChange={(e) => update({ volume: parseFloat(e.target.value) })}
              className="mt-2 w-full accent-phone-accent"
            />
          </Row>
        </Section>

        <Section title="Language">
          <Row label="Language">
            <Toggle
              options={[
                { v: "en", l: "English" },
                { v: "sr", l: "Srpski" },
              ]}
              value={s.language}
              onChange={(v) => update({ language: v as "en" | "sr" })}
            />
          </Row>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-widest text-phone-muted">{title}</p>
      <div className="phone-glass rounded-2xl">
        {children}
      </div>
    </div>
  );
}

function Row({ label, children, stacked }: { label: string; children: React.ReactNode; stacked?: boolean }) {
  return (
    <div className={"border-b border-white/5 px-4 py-3 last:border-0 " + (stacked ? "" : "flex items-center justify-between gap-3")}>
      <span className="text-xs font-medium text-foreground">{label}</span>
      {children}
    </div>
  );
}

function SwitchRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Row label={label}>
      <button
        onClick={() => onChange(!value)}
        className={"relative h-6 w-11 rounded-full transition " + (value ? "bg-phone-accent" : "bg-foreground/15")}
      >
        <span className={"absolute top-0.5 size-5 rounded-full bg-white transition " + (value ? "left-[1.4rem]" : "left-0.5")} />
      </button>
    </Row>
  );
}

function Toggle<T extends string>({ options, value, onChange }: { options: { v: T; l: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex gap-1 rounded-full bg-foreground/5 p-1">
      {options.map((o) => (
        <button
          key={o.v}
          onClick={() => onChange(o.v)}
          className={"rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest " + (value === o.v ? "bg-phone-accent text-white" : "text-phone-muted")}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

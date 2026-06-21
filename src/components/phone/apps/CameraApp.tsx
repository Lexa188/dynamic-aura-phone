import { useState } from "react";
import { AppHeader } from "../widgets/AppHeader";
import { Camera, Video, RefreshCw, Image as ImageIcon, Aperture } from "lucide-react";

type Photo = { id: string; gradient: string; ts: number };

const seedGradients = [
  "linear-gradient(135deg,#1e293b,#0f172a)",
  "linear-gradient(135deg,#3a0d0a,#0a0a0a)",
  "linear-gradient(135deg,#064e3b,#0f172a)",
  "linear-gradient(135deg,#312e81,#0a0a0a)",
];

export function CameraApp() {
  const [mode, setMode] = useState<"photo" | "video">("photo");
  const [photos, setPhotos] = useState<Photo[]>([
    { id: "p1", gradient: seedGradients[0], ts: Date.now() - 100000 },
    { id: "p2", gradient: seedGradients[2], ts: Date.now() - 50000 },
  ]);
  const [preview, setPreview] = useState<Photo | null>(null);

  const snap = () => {
    if (mode === "video") return;
    setPhotos((p) => [
      { id: "p" + Date.now(), gradient: seedGradients[Math.floor(Math.random() * seedGradients.length)], ts: Date.now() },
      ...p,
    ]);
  };

  if (preview) {
    return (
      <div className="absolute inset-0 z-10 flex flex-col bg-black">
        <AppHeader title="Photo" onBack={() => setPreview(null)} />
        <div className="m-4 flex-1 rounded-2xl ring-1 ring-white/10" style={{ background: preview.gradient }} />
        <div className="flex justify-around p-4">
          <button className="phone-glass rounded-2xl px-4 py-2 text-[11px] text-foreground">Share</button>
          <button
            onClick={() => {
              setPhotos((p) => p.filter((x) => x.id !== preview.id));
              setPreview(null);
            }}
            className="phone-glass rounded-2xl px-4 py-2 text-[11px] text-rose-400"
          >
            Delete
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-black">
      <AppHeader title="Camera" />
      {/* viewfinder */}
      <div className="relative m-4 flex-1 overflow-hidden rounded-2xl ring-1 ring-white/10 dot-grid bg-gradient-to-br from-zinc-900 to-black">
        <div className="absolute inset-3 rounded-xl border border-white/10" />
        <div className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-phone-accent/50" />
        <span className="absolute left-3 top-3 font-mono text-[9px] uppercase tracking-widest text-phone-accent">REC ●</span>
      </div>

      <div className="flex items-center justify-around px-6 pb-10">
        <button
          onClick={() => setPreview(photos[0] ?? null)}
          className="grid size-12 place-items-center rounded-xl ring-1 ring-white/10"
          style={{ background: photos[0]?.gradient ?? "#222" }}
        >
          {!photos[0] && <ImageIcon className="size-5 text-foreground/60" />}
        </button>
        <button onClick={snap} className="grid size-16 place-items-center rounded-full bg-white ring-4 ring-white/20">
          <Aperture className="size-8 text-black" />
        </button>
        <button className="grid size-12 place-items-center rounded-full bg-foreground/10 text-foreground/80">
          <RefreshCw className="size-5" />
        </button>
      </div>
      <div className="mx-auto mb-6 flex gap-1 rounded-full bg-foreground/5 p-1">
        <button
          onClick={() => setMode("photo")}
          className={"flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest " + (mode === "photo" ? "bg-phone-accent text-white" : "text-phone-muted")}
        >
          <Camera className="size-3" /> Photo
        </button>
        <button
          onClick={() => setMode("video")}
          className={"flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest " + (mode === "video" ? "bg-phone-accent text-white" : "text-phone-muted")}
        >
          <Video className="size-3" /> Video
        </button>
      </div>
    </div>
  );
}

export function GalleryApp() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Gallery" subtitle="2 albums · 48 items" />
      <div className="flex-1 overflow-y-auto px-3 pb-12 scrollbar-hidden">
        <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-widest text-phone-muted">Recents</p>
        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-md ring-1 ring-white/5"
              style={{
                background: `linear-gradient(${(i * 23) % 360}deg, hsl(${(i * 50) % 360},20%,18%), #0a0a0a)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

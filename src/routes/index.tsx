import { createFileRoute } from "@tanstack/react-router";
import { PhoneProvider } from "@/lib/phone/store";
import { PhoneShell } from "@/components/phone/PhoneShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FiveM Phone — Roleplay Smartphone UI" },
      {
        name: "description",
        content:
          "Premium modular FiveM smartphone UI: Dynamic Island, glassmorphism, calls, messages, valet, music — QB-Core, Qbox, ESX ready.",
      },
      { property: "og:title", content: "FiveM Phone — Roleplay Smartphone UI" },
      {
        property: "og:description",
        content: "Premium FiveM phone UI with 20+ apps, Dynamic Island, music, valet, NUI callbacks.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PhoneProvider>
      <Background />
      <PhoneShell />
    </PhoneProvider>
  );
}

function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#040405]">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 70% 30%, rgba(255,65,50,0.10), transparent 60%), radial-gradient(circle at 20% 80%, rgba(255,65,50,0.06), transparent 60%)",
        }}
      />
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="relative z-10 flex h-full flex-col items-start justify-center px-12 max-w-2xl">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-phone-accent">
          FiveM // Phone v1.0
        </span>
        <h1 className="mt-4 text-5xl font-extrabold leading-none tracking-tighter text-foreground">
          Mono Industrial
          <br />
          <span className="text-phone-muted">smartphone UI</span>
        </h1>
        <p className="mt-6 max-w-md text-sm text-foreground/60">
          Modular front-end for QB-Core, Qbox, and ESX. Glassmorphism, Dynamic Island,
          multitasking, music persistence, valet, and 20+ app screens. NUI callbacks
          are wired through <span className="font-mono text-phone-accent">src/lib/phone/nui.ts</span>.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <Pill>Calls · Messages · Contacts</Pill>
          <Pill>Valet · Music · Bank · GPS</Pill>
          <Pill>Camera · Gallery · Settings</Pill>
          <Pill>+ 13 placeholder apps</Pill>
        </div>
        <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-phone-muted">
          Click the launcher → bottom-right
        </p>
      </div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="phone-glass rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground/80">
      {children}
    </span>
  );
}

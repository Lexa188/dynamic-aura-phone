import { useState } from "react";
import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { AppHeader } from "../widgets/AppHeader";
import { Car, MapPin, Send, AlertTriangle, Loader2, CheckCircle2 } from "lucide-react";

const VALET_PRICE = 250;

export function ValetApp() {
  const { state, now } = usePhone();
  const { requestValet, setWaypoint } = usePhoneActions();
  const [error, setError] = useState<string | null>(null);
  const [pendingPlate, setPendingPlate] = useState<string | null>(null);

  const cooldownLeft = Math.max(0, state.valetCooldownUntil - now);
  const cooldownSec = Math.ceil(cooldownLeft / 1000);

  const handleRequest = (plate: string) => {
    setError(null);
    if (cooldownLeft > 0) return setError(`Cooldown active — ${cooldownSec}s remaining`);
    if (state.balance < VALET_PRICE) return setError("Insufficient funds");
    setPendingPlate(plate);
    requestValet(plate);
    window.setTimeout(() => setPendingPlate(null), 4200);
  };

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Garage & Valet" subtitle={`${state.vehicles.length} vehicles`} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-12 scrollbar-hidden">
        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-rose-500/15 px-3 py-2 text-rose-300 ring-1 ring-rose-500/30">
            <AlertTriangle className="size-4" />
            <span className="text-xs">{error}</span>
          </div>
        )}

        {state.vehicles.map((v) => {
          const statusBadge = {
            outside: { label: "Outside", cls: "bg-amber-500/15 text-amber-400 ring-amber-500/30" },
            "in-garage": { label: "In garage", cls: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30" },
            impounded: { label: "Impounded", cls: "bg-rose-500/15 text-rose-400 ring-rose-500/30" },
            unknown: { label: "Unknown", cls: "bg-zinc-500/15 text-zinc-400 ring-zinc-500/30" },
          }[v.status];

          const isPending = pendingPlate === v.plate;

          return (
            <div key={v.plate} className="phone-glass rounded-2xl p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-phone-accent/15 text-phone-accent ring-1 ring-phone-accent/30">
                    <Car className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground">{v.model}</p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-phone-muted">
                      {v.className} · {v.plate}
                    </p>
                  </div>
                </div>
                <span className={"rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest ring-1 " + statusBadge.cls}>
                  {statusBadge.label}
                </span>
              </div>
              {v.garage && <p className="mt-2 font-mono text-[10px] text-phone-muted">Garage · {v.garage}</p>}
              {v.location && <p className="mt-2 font-mono text-[10px] text-phone-muted">Location · {v.location}</p>}

              <div className="mt-3 flex gap-2">
                {v.status === "outside" && (
                  <button
                    onClick={() => setWaypoint({ x: 0, y: 0 })}
                    className="phone-glass flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-[11px] font-semibold text-foreground"
                  >
                    <MapPin className="size-3.5" /> Locate
                  </button>
                )}
                {v.status === "in-garage" && (
                  <button
                    disabled={isPending || cooldownLeft > 0}
                    onClick={() => handleRequest(v.plate)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-phone-accent py-2.5 text-[11px] font-semibold text-white disabled:opacity-50"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="size-3.5 animate-spin" /> Arriving…
                      </>
                    ) : (
                      <>
                        <Send className="size-3.5" /> Request valet · ${VALET_PRICE}
                      </>
                    )}
                  </button>
                )}
                {v.status === "impounded" && (
                  <button className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-rose-500/15 py-2.5 text-[11px] font-semibold text-rose-300">
                    Pay impound fee
                  </button>
                )}
                {v.status === "unknown" && (
                  <p className="font-mono text-[10px] text-phone-muted">Last seen location unavailable</p>
                )}
              </div>
            </div>
          );
        })}

        {cooldownLeft > 0 && (
          <p className="flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-phone-muted">
            <CheckCircle2 className="size-3 text-phone-success" /> Cooldown {cooldownSec}s
          </p>
        )}
      </div>
    </div>
  );
}

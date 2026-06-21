import { useState } from "react";
import { usePhone } from "@/lib/phone/store";
import { AppHeader } from "../widgets/AppHeader";
import { ArrowDownLeft, ArrowUpRight, Send, Wallet, Plus } from "lucide-react";
import { PhoneNUI } from "@/lib/phone/nui";

export function BankApp() {
  const { state, dispatch } = usePhone();
  const [send, setSend] = useState(false);
  const [form, setForm] = useState({ to: "", amount: "" });

  if (send) {
    return (
      <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
        <AppHeader title="Send money" onBack={() => setSend(false)} />
        <div className="space-y-3 px-6 pt-4">
          <Field label="Recipient (name / account)" value={form.to} onChange={(v) => setForm({ ...form, to: v })} />
          <Field label="Amount" value={form.amount} onChange={(v) => setForm({ ...form, amount: v })} />
          <button
            onClick={() => {
              const amt = parseFloat(form.amount);
              if (!form.to || !amt || amt <= 0 || amt > state.balance) return;
              dispatch({ type: "BANK_TRANSFER", to: form.to, amount: amt });
              PhoneNUI.bankTransfer(form.to, amt);
              setForm({ to: "", amount: "" });
              setSend(false);
            }}
            className="mt-4 w-full rounded-2xl bg-phone-accent py-3 font-mono text-[10px] uppercase tracking-widest text-white"
          >
            Confirm transfer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Bank" />
      <div className="px-4">
        <div className="rounded-3xl bg-gradient-to-br from-phone-accent to-rose-700 p-5 text-white shadow-lg ring-1 ring-white/10">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">Available balance</span>
            <Wallet className="size-4 opacity-80" />
          </div>
          <p className="mt-3 font-mono text-3xl font-extrabold tracking-tight">${state.balance.toLocaleString()}</p>
          <p className="mt-1 font-mono text-[10px] opacity-80">CARD •••• 4421</p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <Action icon={<Send className="size-4" />} label="Send" onClick={() => setSend(true)} />
          <Action icon={<ArrowDownLeft className="size-4" />} label="Request" onClick={() => {}} />
          <Action icon={<Plus className="size-4" />} label="Deposit" onClick={() => {}} />
        </div>
      </div>

      <div className="mt-6 px-4 pb-12 flex-1 overflow-y-auto scrollbar-hidden">
        <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-widest text-phone-muted">Transactions</p>
        <div className="space-y-1">
          {state.transactions.map((t) => (
            <div key={t.id} className="phone-glass flex items-center gap-3 rounded-xl px-3 py-2.5">
              <span className={"grid size-9 place-items-center rounded-full " + (t.type === "in" ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400")}>
                {t.type === "in" ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{t.type === "in" ? t.from : t.to}</p>
                <p className="font-mono text-[10px] text-phone-muted">{t.label}</p>
              </div>
              <span className={"font-mono text-sm font-bold " + (t.type === "in" ? "text-emerald-400" : "text-rose-400")}>
                {t.type === "in" ? "+" : "-"}${t.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Action({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="phone-glass flex flex-col items-center gap-1.5 rounded-2xl py-3 text-foreground">
      <span className="grid size-9 place-items-center rounded-full bg-phone-accent/15 text-phone-accent">{icon}</span>
      <span className="font-mono text-[9px] uppercase tracking-widest">{label}</span>
    </button>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="phone-glass block rounded-2xl px-4 py-3">
      <span className="font-mono text-[9px] uppercase tracking-widest text-phone-muted">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full bg-transparent text-sm text-foreground focus:outline-none" />
    </label>
  );
}

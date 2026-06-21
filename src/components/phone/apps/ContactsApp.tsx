import { useState } from "react";
import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { AppHeader } from "../widgets/AppHeader";
import { Search, Plus, Star, MessageSquare, Phone, Share2, Ban, Trash2 } from "lucide-react";
import { PhoneNUI } from "@/lib/phone/nui";

export function ContactsApp() {
  const { state, dispatch } = usePhone();
  const { startCall } = usePhoneActions();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", number: "" });

  const list = state.contacts
    .filter((c) => !c.blocked)
    .filter((c) => !search || c.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

  const detail = state.contacts.find((c) => c.id === open);

  if (detail) {
    return (
      <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
        <AppHeader title="Contact" onBack={() => setOpen(null)} />
        <div className="flex flex-col items-center px-6">
          <span className="grid size-24 place-items-center rounded-full bg-phone-accent/15 text-2xl font-bold text-phone-accent ring-1 ring-phone-accent/30">
            {initials(detail.name)}
          </span>
          <h2 className="mt-4 text-xl font-bold text-foreground">{detail.name}</h2>
          <p className="font-mono text-xs text-phone-muted">{detail.number}</p>
          <div className="mt-6 grid w-full grid-cols-4 gap-2">
            <ActionBtn icon={<Phone className="size-4" />} label="Call" onClick={() => startCall({ name: detail.name, number: detail.number })} />
            <ActionBtn icon={<MessageSquare className="size-4" />} label="Msg" onClick={() => {}} />
            <ActionBtn
              icon={<Star className={"size-4 " + (detail.favorite ? "fill-phone-warn text-phone-warn" : "")} />}
              label="Fav"
              onClick={() => dispatch({ type: "UPDATE_CONTACT", id: detail.id, patch: { favorite: !detail.favorite } })}
            />
            <ActionBtn
              icon={<Share2 className="size-4" />}
              label="Share"
              onClick={() => PhoneNUI.shareContact(detail.id)}
            />
          </div>
          <button
            onClick={() => dispatch({ type: "UPDATE_CONTACT", id: detail.id, patch: { blocked: true } })}
            className="phone-glass mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm text-rose-400"
          >
            <Ban className="size-4" /> Block
          </button>
          <button
            onClick={() => {
              dispatch({ type: "DELETE_CONTACT", id: detail.id });
              setOpen(null);
            }}
            className="phone-glass mt-2 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm text-rose-400"
          >
            <Trash2 className="size-4" /> Delete
          </button>
        </div>
      </div>
    );
  }

  if (adding) {
    return (
      <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
        <AppHeader title="New contact" onBack={() => setAdding(false)} />
        <div className="space-y-3 px-6 pt-4">
          <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Field label="Number" value={form.number} onChange={(v) => setForm({ ...form, number: v })} />
          <button
            onClick={() => {
              if (!form.name || !form.number) return;
              const contact = { id: `c-${Date.now()}`, name: form.name, number: form.number };
              dispatch({ type: "ADD_CONTACT", contact });
              PhoneNUI.addContact(contact);
              setForm({ name: "", number: "" });
              setAdding(false);
            }}
            className="mt-4 w-full rounded-2xl bg-phone-accent py-3 font-mono text-[10px] uppercase tracking-widest text-white"
          >
            Save contact
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader
        title="Contacts"
        right={
          <button
            onClick={() => setAdding(true)}
            className="grid size-8 place-items-center rounded-full bg-phone-accent text-white"
            aria-label="Add"
          >
            <Plus className="size-4" />
          </button>
        }
      />
      <div className="px-4">
        <div className="phone-glass flex items-center gap-2 rounded-full px-3 py-2">
          <Search className="size-3.5 text-phone-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contacts"
            className="flex-1 bg-transparent text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-2 pt-3 pb-12 scrollbar-hidden">
        {list.map((c) => (
          <button
            key={c.id}
            onClick={() => setOpen(c.id)}
            className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-foreground/5"
          >
            <span className="grid size-9 place-items-center rounded-full bg-foreground/10 text-xs font-bold text-foreground">
              {initials(c.name)}
            </span>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-foreground">{c.name}</p>
              <p className="font-mono text-[10px] text-phone-muted">{c.number}</p>
            </div>
            {c.favorite && <Star className="size-3.5 fill-phone-warn text-phone-warn" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function ActionBtn({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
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

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

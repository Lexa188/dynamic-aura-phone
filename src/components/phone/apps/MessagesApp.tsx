import { useMemo, useState } from "react";
import { usePhone, usePhoneActions, type Message } from "@/lib/phone/store";
import { AppHeader } from "../widgets/AppHeader";
import { ChevronLeft, MapPin, Phone, Send, Search, CheckCheck } from "lucide-react";
import { PhoneNUI } from "@/lib/phone/nui";

export function MessagesApp() {
  const { state, dispatch, now } = usePhone();
  const { startCall, sendMessage, setWaypoint } = usePhoneActions();
  const [openConv, setOpenConv] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");

  const conv = state.conversations.find((c) => c.id === openConv);
  const contact = conv ? state.contacts.find((c) => c.id === conv.contactId) : null;

  const list = useMemo(() => {
    return state.conversations
      .map((c) => {
        const ct = state.contacts.find((x) => x.id === c.contactId);
        const last = c.messages[c.messages.length - 1];
        return { c, ct, last };
      })
      .filter(({ ct }) => !search || (ct?.name.toLowerCase().includes(search.toLowerCase())));
  }, [state.conversations, state.contacts, search]);

  if (openConv && conv && contact) {
    return (
      <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
        <div className="relative z-10 flex items-center gap-3 px-4 pb-3 pt-14">
          <button onClick={() => setOpenConv(null)} className="grid size-8 place-items-center rounded-full bg-foreground/10 text-foreground">
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex flex-1 items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-phone-accent/15 text-xs font-bold text-phone-accent ring-1 ring-phone-accent/30">
              {initials(contact.name)}
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">{contact.name}</p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-emerald-400">Online</p>
            </div>
          </div>
          <button onClick={() => startCall({ name: contact.name, number: contact.number })} className="grid size-8 place-items-center rounded-full bg-foreground/10 text-foreground">
            <Phone className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-2 pb-24 scrollbar-hidden">
          {conv.messages.map((m) => (
            <MessageBubble key={m.id} m={m} onLocationClick={(coords) => setWaypoint(coords)} />
          ))}
        </div>

        <div className="absolute inset-x-3 bottom-4">
          <div className="phone-glass-strong flex items-center gap-2 rounded-full p-1.5">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Message"
              className="flex-1 bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-phone-muted focus:outline-none"
            />
            <button
              onClick={() => {
                if (!draft.trim()) return;
                sendMessage(contact.id, draft);
                setDraft("");
              }}
              className="grid size-9 place-items-center rounded-full bg-phone-accent text-white"
            >
              <Send className="size-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-phone-bg">
      <AppHeader title="Messages" />
      <div className="px-4">
        <div className="phone-glass flex items-center gap-2 rounded-full px-3 py-2">
          <Search className="size-3.5 text-phone-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="flex-1 bg-transparent text-xs text-foreground placeholder:text-phone-muted focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pt-3 pb-24 scrollbar-hidden">
        {list.map(({ c, ct, last }) => (
          <button
            key={c.id}
            onClick={() => {
              setOpenConv(c.id);
              dispatch({ type: "MARK_CONV_READ", conversationId: c.id });
              PhoneNUI.sendMessage; // noop, ensures usage
            }}
            className="flex w-full items-center gap-3 rounded-xl px-2 py-3 hover:bg-foreground/5"
          >
            <span className="grid size-11 place-items-center rounded-full bg-foreground/10 text-sm font-bold text-foreground">
              {ct ? initials(ct.name) : "?"}
            </span>
            <div className="flex-1 text-left">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">{ct?.name}</p>
                <span className="font-mono text-[9px] text-phone-muted">{last && rel(last.timestamp, now)}</span>
              </div>
              <p className="line-clamp-1 text-[12px] text-phone-muted">{last?.body}</p>
            </div>
            {c.unread > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-phone-accent text-[10px] font-bold text-white">
                {c.unread}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function MessageBubble({ m, onLocationClick }: { m: Message; onLocationClick: (coords: { x: number; y: number }) => void }) {
  const isMe = m.from === "me";
  if (m.type === "location" && m.coords) {
    return (
      <div className={"flex " + (isMe ? "justify-end" : "justify-start")}>
        <button
          onClick={() => onLocationClick({ x: m.coords!.x, y: m.coords!.y })}
          className="phone-glass max-w-[80%] overflow-hidden rounded-2xl text-left"
        >
          <div className="h-24 w-full dot-grid bg-phone-elevated" />
          <div className="flex items-center gap-2 p-3">
            <MapPin className="size-4 text-phone-accent" />
            <div>
              <p className="text-xs font-semibold text-foreground">{m.coords.label ?? "Pinned location"}</p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-phone-muted">Tap to set waypoint</p>
            </div>
          </div>
        </button>
      </div>
    );
  }
  return (
    <div className={"flex flex-col gap-1 " + (isMe ? "items-end" : "items-start")}>
      <div
        className={
          "max-w-[80%] rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed " +
          (isMe ? "bg-phone-accent text-white rounded-tr-sm" : "bg-foreground/10 text-foreground rounded-tl-sm")
        }
      >
        {m.body}
      </div>
      <div className="flex items-center gap-1 px-1">
        <span className="font-mono text-[9px] text-phone-muted">{new Date(m.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}</span>
        {isMe && m.seen && <CheckCheck className="size-3 text-emerald-400" />}
      </div>
    </div>
  );
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}
function rel(t: number, now: number) {
  const d = Math.floor((now - t) / 1000);
  if (d < 60) return "now";
  if (d < 3600) return `${Math.floor(d / 60)}m`;
  if (d < 86400) return `${Math.floor(d / 3600)}h`;
  return `${Math.floor(d / 86400)}d`;
}

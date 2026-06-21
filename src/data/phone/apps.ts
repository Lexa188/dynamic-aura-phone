import {
  Phone,
  MessageSquare,
  Users,
  Car,
  Music,
  Camera,
  Image as ImageIcon,
  Landmark,
  MapPin,
  Settings,
  Twitter,
  Instagram,
  ShoppingBag,
  Mail,
  StickyNote,
  Calculator,
  CloudSun,
  Briefcase,
  Siren,
  Building2,
  Flag,
  Bitcoin,
  Gamepad2,
  Video,
  type LucideIcon,
} from "lucide-react";
import type { AppId } from "@/lib/phone/store";

export type AppMeta = {
  id: AppId;
  name: string;
  icon: LucideIcon;
  color: string; // tailwind bg utility for icon bg
  group?: "social" | "fun" | "work";
};

export const APPS: AppMeta[] = [
  { id: "phone", name: "Phone", icon: Phone, color: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30" },
  { id: "messages", name: "Messages", icon: MessageSquare, color: "bg-sky-500/15 text-sky-400 ring-sky-500/30" },
  { id: "contacts", name: "Contacts", icon: Users, color: "bg-amber-500/15 text-amber-400 ring-amber-500/30" },
  { id: "valet", name: "Garage", icon: Car, color: "bg-orange-500/15 text-orange-400 ring-orange-500/30" },
  { id: "music", name: "Music", icon: Music, color: "bg-rose-500/15 text-rose-400 ring-rose-500/30" },
  { id: "camera", name: "Camera", icon: Camera, color: "bg-zinc-500/15 text-zinc-200 ring-zinc-400/30" },
  { id: "gallery", name: "Gallery", icon: ImageIcon, color: "bg-violet-500/15 text-violet-300 ring-violet-500/30" },
  { id: "bank", name: "Bank", icon: Landmark, color: "bg-yellow-500/15 text-yellow-400 ring-yellow-500/30" },
  { id: "gps", name: "Maps", icon: MapPin, color: "bg-cyan-500/15 text-cyan-300 ring-cyan-500/30" },
  { id: "settings", name: "Settings", icon: Settings, color: "bg-zinc-700/40 text-zinc-200 ring-zinc-500/30" },
  { id: "twitter", name: "X", icon: Twitter, color: "bg-zinc-900 text-white ring-zinc-700", group: "social" },
  { id: "instagram", name: "Insta", icon: Instagram, color: "bg-gradient-to-br from-fuchsia-500 to-amber-400 text-white ring-fuchsia-500/30", group: "social" },
  { id: "tiktok", name: "Reels", icon: Video, color: "bg-black text-white ring-zinc-700", group: "social" },
  { id: "marketplace", name: "Market", icon: ShoppingBag, color: "bg-lime-500/15 text-lime-400 ring-lime-500/30", group: "work" },
  { id: "mail", name: "Mail", icon: Mail, color: "bg-blue-500/15 text-blue-400 ring-blue-500/30", group: "work" },
  { id: "notes", name: "Notes", icon: StickyNote, color: "bg-yellow-400/15 text-yellow-200 ring-yellow-400/30", group: "work" },
  { id: "calculator", name: "Calc", icon: Calculator, color: "bg-zinc-800 text-white ring-zinc-700", group: "fun" },
  { id: "weather", name: "Weather", icon: CloudSun, color: "bg-sky-600/20 text-sky-300 ring-sky-500/30", group: "fun" },
  { id: "jobs", name: "Jobs", icon: Briefcase, color: "bg-teal-500/15 text-teal-300 ring-teal-500/30", group: "work" },
  { id: "dispatch", name: "Dispatch", icon: Siren, color: "bg-red-600/20 text-red-400 ring-red-600/40", group: "work" },
  { id: "business", name: "Business", icon: Building2, color: "bg-indigo-500/15 text-indigo-300 ring-indigo-500/30", group: "work" },
  { id: "racing", name: "Racing", icon: Flag, color: "bg-red-500/15 text-red-300 ring-red-500/30", group: "fun" },
  { id: "crypto", name: "Crypto", icon: Bitcoin, color: "bg-amber-600/15 text-amber-300 ring-amber-600/30", group: "fun" },
  { id: "games", name: "Games", icon: Gamepad2, color: "bg-fuchsia-500/15 text-fuchsia-300 ring-fuchsia-500/30", group: "fun" },
];

export const HOME_PAGE_APPS: AppId[] = [
  "phone",
  "messages",
  "contacts",
  "valet",
  "music",
  "camera",
  "gallery",
  "bank",
  "gps",
  "weather",
  "notes",
  "calculator",
  "twitter",
  "instagram",
  "tiktok",
  "marketplace",
  "mail",
  "jobs",
  "dispatch",
  "business",
  "racing",
  "crypto",
  "games",
  "settings",
];

export const DOCK_APPS: AppId[] = ["phone", "messages", "music", "settings"];

export function getApp(id: AppId): AppMeta {
  return APPS.find((a) => a.id === id) ?? APPS[0];
}

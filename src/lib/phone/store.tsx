import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  mockCalls,
  mockContacts,
  mockConversations,
  mockNotifications,
  mockSavedLocations,
  mockTracks,
  mockTransactions,
  mockVehicles,
  type CallRecord,
  type Contact,
  type Conversation,
  type Message,
  type Notification,
  type Track,
  type Transaction,
  type Vehicle,
} from "@/data/phone/mockData";

export type { Message };
import { PhoneNUI } from "./nui";

export type FrameStyle = "titan" | "android" | "minimal" | "retro";
export type ThemeMode = "dark" | "light";
export type CallState = {
  active: boolean;
  contact?: { name: string; number: string };
  direction: "incoming" | "outgoing" | "active" | null;
  startedAt?: number;
  muted: boolean;
  speaker: boolean;
};

export type MusicState = {
  current?: Track;
  playing: boolean;
  progress: number;
  volume: number;
  shuffle: boolean;
  loop: boolean;
  queue: Track[];
  mode: "private" | "proximity";
};

export type PhoneSettings = {
  theme: ThemeMode;
  frame: FrameStyle;
  wallpaper: string; // gradient id
  accent: string; // hex
  ringtone: string;
  volume: number;
  airplane: boolean;
  bluetooth: boolean;
  wifi: boolean;
  language: "en" | "sr";
};

export type AppId =
  | "phone"
  | "messages"
  | "contacts"
  | "valet"
  | "music"
  | "camera"
  | "gallery"
  | "bank"
  | "gps"
  | "settings"
  | "twitter"
  | "instagram"
  | "tiktok"
  | "marketplace"
  | "mail"
  | "notes"
  | "calculator"
  | "weather"
  | "jobs"
  | "dispatch"
  | "business"
  | "racing"
  | "crypto"
  | "games";

export type PhoneState = {
  open: boolean;
  locked: boolean;
  currentApp: AppId | null;
  openApps: AppId[]; // multitasking stack
  controlCenter: boolean;
  notificationCenter: boolean;
  multitasking: boolean;
  contacts: Contact[];
  calls: CallRecord[];
  conversations: Conversation[];
  vehicles: Vehicle[];
  transactions: Transaction[];
  notifications: Notification[];
  savedLocations: typeof mockSavedLocations;
  balance: number;
  call: CallState;
  music: MusicState;
  settings: PhoneSettings;
  shareRequest: { id: string; from: string; contact: { name: string; number: string } } | null;
  valetCooldownUntil: number;
};

const initialState: PhoneState = {
  open: false,
  locked: true,
  currentApp: null,
  openApps: [],
  controlCenter: false,
  notificationCenter: false,
  multitasking: false,
  contacts: mockContacts,
  calls: mockCalls,
  conversations: mockConversations,
  vehicles: mockVehicles,
  transactions: mockTransactions,
  notifications: mockNotifications,
  savedLocations: mockSavedLocations,
  balance: 48230,
  call: { active: false, direction: null, muted: false, speaker: false },
  music: {
    current: mockTracks[0],
    playing: false,
    progress: 0,
    volume: 0.6,
    shuffle: false,
    loop: false,
    queue: mockTracks,
    mode: "private",
  },
  settings: {
    theme: "dark",
    frame: "titan",
    wallpaper: "noir",
    accent: "#ff4132",
    ringtone: "classic",
    volume: 0.7,
    airplane: false,
    bluetooth: true,
    wifi: true,
    language: "en",
  },
  shareRequest: null,
  valetCooldownUntil: 0,
};

type Action =
  | { type: "OPEN" }
  | { type: "CLOSE" }
  | { type: "UNLOCK" }
  | { type: "LOCK" }
  | { type: "OPEN_APP"; app: AppId }
  | { type: "CLOSE_APP"; app?: AppId }
  | { type: "GO_HOME" }
  | { type: "TOGGLE_CC" }
  | { type: "TOGGLE_NC" }
  | { type: "TOGGLE_MULTITASKING" }
  | { type: "UPDATE_SETTINGS"; patch: Partial<PhoneSettings> }
  | { type: "ADD_CONTACT"; contact: Contact }
  | { type: "UPDATE_CONTACT"; id: string; patch: Partial<Contact> }
  | { type: "DELETE_CONTACT"; id: string }
  | { type: "SEND_MESSAGE"; conversationId?: string; contactId: string; message: Message }
  | { type: "MARK_CONV_READ"; conversationId: string }
  | { type: "INCOMING_CALL"; contact: { name: string; number: string } }
  | { type: "START_CALL"; contact: { name: string; number: string } }
  | { type: "ACCEPT_CALL" }
  | { type: "END_CALL" }
  | { type: "TOGGLE_MUTE" }
  | { type: "TOGGLE_SPEAKER" }
  | { type: "MUSIC_SET"; patch: Partial<MusicState> }
  | { type: "MUSIC_PROGRESS"; value: number }
  | { type: "BANK_TRANSFER"; to: string; amount: number; label?: string }
  | { type: "ADD_NOTIFICATION"; n: Notification }
  | { type: "DISMISS_NOTIFICATION"; id: string }
  | { type: "SHARE_REQUEST"; payload: PhoneState["shareRequest"] }
  | { type: "VEHICLE_STATUS"; plate: string; patch: Partial<Vehicle> }
  | { type: "SET_COOLDOWN"; until: number };

function reducer(state: PhoneState, action: Action): PhoneState {
  switch (action.type) {
    case "OPEN":
      return { ...state, open: true };
    case "CLOSE":
      return { ...state, open: false, controlCenter: false, notificationCenter: false, multitasking: false };
    case "UNLOCK":
      return { ...state, locked: false };
    case "LOCK":
      return { ...state, locked: true, currentApp: null, multitasking: false, controlCenter: false, notificationCenter: false };
    case "OPEN_APP": {
      const openApps = state.openApps.includes(action.app)
        ? state.openApps
        : [...state.openApps, action.app];
      return { ...state, currentApp: action.app, openApps, multitasking: false };
    }
    case "CLOSE_APP": {
      const target = action.app ?? state.currentApp;
      if (!target) return state;
      const openApps = state.openApps.filter((a) => a !== target);
      const currentApp =
        state.currentApp === target ? null : state.currentApp;
      return { ...state, openApps, currentApp };
    }
    case "GO_HOME":
      return { ...state, currentApp: null, multitasking: false };
    case "TOGGLE_CC":
      return { ...state, controlCenter: !state.controlCenter, notificationCenter: false };
    case "TOGGLE_NC":
      return { ...state, notificationCenter: !state.notificationCenter, controlCenter: false };
    case "TOGGLE_MULTITASKING":
      return { ...state, multitasking: !state.multitasking };
    case "UPDATE_SETTINGS":
      return { ...state, settings: { ...state.settings, ...action.patch } };
    case "ADD_CONTACT":
      return { ...state, contacts: [...state.contacts, action.contact] };
    case "UPDATE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((c) => (c.id === action.id ? { ...c, ...action.patch } : c)),
      };
    case "DELETE_CONTACT":
      return { ...state, contacts: state.contacts.filter((c) => c.id !== action.id) };
    case "SEND_MESSAGE": {
      const { contactId, message } = action;
      const existing = state.conversations.find((c) => c.contactId === contactId);
      if (existing) {
        return {
          ...state,
          conversations: state.conversations.map((c) =>
            c.contactId === contactId ? { ...c, messages: [...c.messages, message], unread: message.from === "me" ? c.unread : c.unread + 1 } : c,
          ),
        };
      }
      return {
        ...state,
        conversations: [
          ...state.conversations,
          { id: `conv-${Date.now()}`, contactId, messages: [message], unread: message.from === "me" ? 0 : 1 },
        ],
      };
    }
    case "MARK_CONV_READ":
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId ? { ...c, unread: 0 } : c,
        ),
      };
    case "INCOMING_CALL":
      return {
        ...state,
        call: { active: true, direction: "incoming", contact: action.contact, muted: false, speaker: false },
      };
    case "START_CALL":
      return {
        ...state,
        call: { active: true, direction: "outgoing", contact: action.contact, muted: false, speaker: false, startedAt: Date.now() },
      };
    case "ACCEPT_CALL":
      return {
        ...state,
        call: { ...state.call, direction: "active", startedAt: Date.now() },
      };
    case "END_CALL":
      return { ...state, call: { active: false, direction: null, muted: false, speaker: false } };
    case "TOGGLE_MUTE":
      return { ...state, call: { ...state.call, muted: !state.call.muted } };
    case "TOGGLE_SPEAKER":
      return { ...state, call: { ...state.call, speaker: !state.call.speaker } };
    case "MUSIC_SET":
      return { ...state, music: { ...state.music, ...action.patch } };
    case "MUSIC_PROGRESS":
      return { ...state, music: { ...state.music, progress: action.value } };
    case "BANK_TRANSFER": {
      const tx: Transaction = {
        id: `tx-${Date.now()}`,
        from: "me",
        to: action.to,
        amount: action.amount,
        type: "out",
        timestamp: Date.now(),
        label: action.label,
      };
      return {
        ...state,
        balance: state.balance - action.amount,
        transactions: [tx, ...state.transactions],
      };
    }
    case "ADD_NOTIFICATION":
      return { ...state, notifications: [action.n, ...state.notifications] };
    case "DISMISS_NOTIFICATION":
      return { ...state, notifications: state.notifications.filter((n) => n.id !== action.id) };
    case "SHARE_REQUEST":
      return { ...state, shareRequest: action.payload };
    case "VEHICLE_STATUS":
      return {
        ...state,
        vehicles: state.vehicles.map((v) =>
          v.plate === action.plate ? { ...v, ...action.patch } : v,
        ),
      };
    case "SET_COOLDOWN":
      return { ...state, valetCooldownUntil: action.until };
    default:
      return state;
  }
}

type Ctx = {
  state: PhoneState;
  dispatch: React.Dispatch<Action>;
  now: number;
};

const PhoneCtx = createContext<Ctx | null>(null);

export function PhoneProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [now, setNow] = useState<number>(0);
  const musicTimer = useRef<number | null>(null);

  // 1s clock — start client-side only to avoid SSR hydration mismatch
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Music ticker — keeps playing even when phone closes (per spec)
  useEffect(() => {
    if (state.music.playing && state.music.current) {
      musicTimer.current = window.setInterval(() => {
        dispatch({ type: "MUSIC_PROGRESS", value: Math.min(state.music.current!.duration, state.music.progress + 1) });
      }, 1000) as unknown as number;
    }
    return () => {
      if (musicTimer.current) window.clearInterval(musicTimer.current);
    };
  }, [state.music.playing, state.music.current, state.music.progress]);

  // Toggle .light-theme on phone root via state.settings.theme — applied per-component below

  const value = useMemo(() => ({ state, dispatch, now }), [state, now]);
  return <PhoneCtx.Provider value={value}>{children}</PhoneCtx.Provider>;
}

export function usePhone() {
  const ctx = useContext(PhoneCtx);
  if (!ctx) throw new Error("usePhone must be used within PhoneProvider");
  return ctx;
}

/* Action helpers (also fire NUI callbacks) */
export function usePhoneActions() {
  const { dispatch, state } = usePhone();

  const openApp = useCallback((app: AppId) => dispatch({ type: "OPEN_APP", app }), [dispatch]);
  const goHome = useCallback(() => dispatch({ type: "GO_HOME" }), [dispatch]);
  const closeApp = useCallback((app?: AppId) => dispatch({ type: "CLOSE_APP", app }), [dispatch]);

  const startCall = useCallback(
    (contact: { name: string; number: string }) => {
      dispatch({ type: "START_CALL", contact });
      PhoneNUI.call(contact.number);
    },
    [dispatch],
  );

  const acceptCall = useCallback(() => {
    dispatch({ type: "ACCEPT_CALL" });
    PhoneNUI.acceptCall();
  }, [dispatch]);

  const endCall = useCallback(() => {
    dispatch({ type: "END_CALL" });
    PhoneNUI.hangup();
  }, [dispatch]);

  const sendMessage = useCallback(
    (contactId: string, body: string, extras?: Partial<Message>) => {
      const msg: Message = {
        id: `m-${Date.now()}`,
        from: "me",
        body,
        timestamp: Date.now(),
        seen: true,
        type: "text",
        ...extras,
      };
      dispatch({ type: "SEND_MESSAGE", contactId, message: msg });
      const contact = state.contacts.find((c) => c.id === contactId);
      if (contact) PhoneNUI.sendMessage(contact.number, body);
    },
    [dispatch, state.contacts],
  );

  const setWaypoint = useCallback((coords: { x: number; y: number }) => {
    PhoneNUI.setWaypoint(coords);
  }, []);

  const requestValet = useCallback(
    (plate: string) => {
      dispatch({ type: "SET_COOLDOWN", until: Date.now() + 1000 * 60 * 2 });
      PhoneNUI.requestValet(plate);
      // Simulate arrival
      window.setTimeout(() => {
        dispatch({ type: "VEHICLE_STATUS", plate, patch: { status: "outside", location: "Your location" } });
        dispatch({
          type: "ADD_NOTIFICATION",
          n: { id: `n-${Date.now()}`, app: "Valet", title: "Vehicle delivered", body: `${plate} arrived`, timestamp: Date.now() },
        });
      }, 4000);
    },
    [dispatch],
  );

  return { openApp, goHome, closeApp, startCall, acceptCall, endCall, sendMessage, setWaypoint, requestValet };
}

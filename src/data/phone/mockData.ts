export type Contact = {
  id: string;
  name: string;
  number: string;
  avatar?: string;
  favorite?: boolean;
  blocked?: boolean;
};

export type CallRecord = {
  id: string;
  contactId?: string;
  name: string;
  number: string;
  direction: "incoming" | "outgoing" | "missed";
  timestamp: number;
  duration?: number;
};

export type Message = {
  id: string;
  from: string; // "me" | contactId
  body: string;
  type?: "text" | "location" | "contact";
  coords?: { x: number; y: number; label?: string };
  contactPayload?: { name: string; number: string };
  timestamp: number;
  seen?: boolean;
};

export type Conversation = {
  id: string;
  contactId: string;
  messages: Message[];
  unread: number;
};

export type Vehicle = {
  plate: string;
  model: string;
  className: string;
  status: "outside" | "in-garage" | "impounded" | "unknown";
  garage?: string;
  location?: string;
};

export type Transaction = {
  id: string;
  from: string;
  to: string;
  amount: number;
  type: "in" | "out";
  timestamp: number;
  label?: string;
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  duration: number; // sec
  thumb?: string;
};

export type Notification = {
  id: string;
  app: string;
  title: string;
  body: string;
  timestamp: number;
  icon?: string;
};

export const mockContacts: Contact[] = [
  { id: "c1", name: "Elias Thorne", number: "555-0142", favorite: true },
  { id: "c2", name: "Maya Ortiz", number: "555-0188", favorite: true },
  { id: "c3", name: "Detective Hayes", number: "555-9000" },
  { id: "c4", name: "Simeon", number: "555-0033" },
  { id: "c5", name: "LS Customs", number: "555-2200" },
  { id: "c6", name: "Lester", number: "555-0421" },
  { id: "c7", name: "Dr. Friedlander", number: "555-3140" },
];

export const mockCalls: CallRecord[] = [
  { id: "cr1", contactId: "c1", name: "Elias Thorne", number: "555-0142", direction: "incoming", timestamp: Date.now() - 1000 * 60 * 14, duration: 245 },
  { id: "cr2", contactId: "c3", name: "Detective Hayes", number: "555-9000", direction: "missed", timestamp: Date.now() - 1000 * 60 * 60 * 2 },
  { id: "cr3", contactId: "c2", name: "Maya Ortiz", number: "555-0188", direction: "outgoing", timestamp: Date.now() - 1000 * 60 * 60 * 5, duration: 88 },
  { id: "cr4", name: "Unknown", number: "555-7841", direction: "missed", timestamp: Date.now() - 1000 * 60 * 60 * 24 },
];

export const mockConversations: Conversation[] = [
  {
    id: "conv1",
    contactId: "c1",
    unread: 2,
    messages: [
      { id: "m1", from: "c1", body: "Package is at the docks. Warehouse 4.", timestamp: Date.now() - 1000 * 60 * 30 },
      { id: "m2", from: "me", body: "On my way. ETA 5min.", timestamp: Date.now() - 1000 * 60 * 28, seen: true },
      { id: "m3", from: "c1", body: "Don't be late. The cargo is hot.", timestamp: Date.now() - 1000 * 60 * 12 },
      { id: "m4", from: "c1", body: "Drop pin when you arrive.", timestamp: Date.now() - 1000 * 60 * 10 },
    ],
  },
  {
    id: "conv2",
    contactId: "c2",
    unread: 0,
    messages: [
      { id: "m5", from: "c2", body: "Coffee tomorrow at Bean Machine?", timestamp: Date.now() - 1000 * 60 * 60 * 3 },
      { id: "m6", from: "me", body: "Pinning the location.", timestamp: Date.now() - 1000 * 60 * 60 * 3, seen: true },
      {
        id: "m7",
        from: "me",
        body: "Bean Machine",
        type: "location",
        coords: { x: -629.7, y: 233.1, label: "Bean Machine, Vinewood" },
        timestamp: Date.now() - 1000 * 60 * 60 * 3,
        seen: true,
      },
    ],
  },
  {
    id: "conv3",
    contactId: "c6",
    unread: 1,
    messages: [
      { id: "m8", from: "c6", body: "New job ready. Come see me.", timestamp: Date.now() - 1000 * 60 * 60 * 1 },
    ],
  },
];

export const mockVehicles: Vehicle[] = [
  { plate: "RP•92AX", model: "Karin Sultan RS", className: "Sports", status: "in-garage", garage: "Legion Square" },
  { plate: "RP•4421", model: "Pfister Comet", className: "Sports", status: "outside", location: "Vespucci Beach" },
  { plate: "VLT•001", model: "Bravado Buffalo", className: "Sedan", status: "impounded" },
  { plate: "RP•7710", model: "Annis Elegy", className: "Sports", status: "in-garage", garage: "Mirror Park" },
  { plate: "RP•0099", model: "Western Bagger", className: "Motorcycle", status: "unknown" },
];

export const mockTransactions: Transaction[] = [
  { id: "t1", from: "Maze Bank", to: "me", amount: 12400, type: "in", timestamp: Date.now() - 1000 * 60 * 15, label: "Salary deposit" },
  { id: "t2", from: "me", to: "LS Customs", amount: 4200, type: "out", timestamp: Date.now() - 1000 * 60 * 60 * 4, label: "Vehicle upgrades" },
  { id: "t3", from: "Elias Thorne", to: "me", amount: 7800, type: "in", timestamp: Date.now() - 1000 * 60 * 60 * 9, label: "Contract" },
  { id: "t4", from: "me", to: "Bean Machine", amount: 18, type: "out", timestamp: Date.now() - 1000 * 60 * 60 * 12, label: "Coffee" },
  { id: "t5", from: "me", to: "Ammu-Nation", amount: 950, type: "out", timestamp: Date.now() - 1000 * 60 * 60 * 26, label: "Supplies" },
];

export const mockTracks: Track[] = [
  { id: "tr1", title: "Nightcall", artist: "Kavinsky", duration: 257 },
  { id: "tr2", title: "Midnight City", artist: "M83", duration: 244 },
  { id: "tr3", title: "Sleepwalk", artist: "Santo & Johnny", duration: 142 },
  { id: "tr4", title: "Static", artist: "Cult of Luna", duration: 312 },
  { id: "tr5", title: "Resonance", artist: "HOME", duration: 213 },
];

export const mockNotifications: Notification[] = [
  { id: "n1", app: "Bank", title: "Transfer received", body: "+$12,400 from Maze Bank", timestamp: Date.now() - 1000 * 60 * 15 },
  { id: "n2", app: "Messages", title: "Elias Thorne", body: "Drop pin when you arrive.", timestamp: Date.now() - 1000 * 60 * 10 },
  { id: "n3", app: "Valet", title: "Vehicle delivered", body: "Karin Sultan RS arrived", timestamp: Date.now() - 1000 * 60 * 60 * 2 },
];

export const mockSavedLocations: { id: string; label: string; coords: { x: number; y: number } }[] = [
  { id: "l1", label: "Home — Eclipse Towers", coords: { x: -773.5, y: 326.7 } },
  { id: "l2", label: "Garage — Legion Square", coords: { x: 215.8, y: -810.2 } },
  { id: "l3", label: "Bean Machine, Vinewood", coords: { x: -629.7, y: 233.1 } },
  { id: "l4", label: "LS Customs", coords: { x: -347.2, y: -133.7 } },
];

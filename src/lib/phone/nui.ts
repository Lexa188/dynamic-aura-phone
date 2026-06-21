/**
 * NUI Bridge — abstracts FiveM NUI callbacks so the UI works both
 * standalone (mock) and inside a FiveM resource.
 *
 * In FiveM, GetParentResourceName() is provided by the NUI runtime.
 * The Lua side registers callbacks via RegisterNUICallback('eventName', cb).
 */

declare global {
  interface Window {
    GetParentResourceName?: () => string;
    invokeNative?: (...args: unknown[]) => void;
  }
}

const isFiveM = (): boolean => {
  return typeof window !== "undefined" && typeof window.GetParentResourceName === "function";
};

export const getResourceName = (): string => {
  if (isFiveM()) return window.GetParentResourceName!();
  return "fivem-phone";
};

/**
 * Send a NUI callback to the Lua client.
 * Server events are routed via the client.lua bridge.
 */
export async function nuiPost<TReq = unknown, TRes = unknown>(
  event: string,
  data: TReq = {} as TReq,
): Promise<TRes> {
  if (!isFiveM()) {
    // Standalone preview — log and resolve with mock
    if (typeof window !== "undefined") {
      // eslint-disable-next-line no-console
      console.info(`[nui:mock] ${event}`, data);
    }
    return Promise.resolve({ ok: true, mock: true } as TRes);
  }

  try {
    const res = await fetch(`https://${getResourceName()}/${event}`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify(data ?? {}),
    });
    return (await res.json()) as TRes;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(`[nui:error] ${event}`, err);
    return { ok: false } as TRes;
  }
}

/**
 * Listen for messages from the Lua client (via SendNUIMessage).
 * Returns an unsubscribe function.
 */
export type NuiMessage<T = unknown> = { type: string; payload?: T };

export function onNuiMessage<T = unknown>(
  type: string,
  handler: (payload: T) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (event: MessageEvent<NuiMessage<T>>) => {
    if (!event.data || event.data.type !== type) return;
    handler(event.data.payload as T);
  };
  window.addEventListener("message", listener);
  return () => window.removeEventListener("message", listener);
}

/* ---------- Typed event helpers ---------- */

export const PhoneNUI = {
  // Phone / Calls
  call: (number: string) => nuiPost("phone:call", { number }),
  hangup: () => nuiPost("phone:hangup"),
  acceptCall: () => nuiPost("phone:accept"),
  declineCall: () => nuiPost("phone:decline"),
  toggleMute: () => nuiPost("phone:mute"),
  toggleSpeaker: () => nuiPost("phone:speaker"),

  // Messages
  sendMessage: (to: string, body: string) => nuiPost("messages:send", { to, body }),
  shareLocation: (to: string, coords: { x: number; y: number }) =>
    nuiPost("messages:share-location", { to, coords }),
  setWaypoint: (coords: { x: number; y: number }) => nuiPost("gps:set-waypoint", { coords }),

  // Contacts
  addContact: (contact: { name: string; number: string }) => nuiPost("contacts:add", contact),
  updateContact: (id: string, data: Partial<{ name: string; number: string; favorite: boolean }>) =>
    nuiPost("contacts:update", { id, data }),
  deleteContact: (id: string) => nuiPost("contacts:delete", { id }),
  shareContact: (id: string) => nuiPost("contacts:share", { id }),
  respondShareContact: (requestId: string, accept: boolean) =>
    nuiPost("contacts:share-response", { requestId, accept }),

  // Valet / Garage
  locateVehicle: (plate: string) => nuiPost("valet:locate", { plate }),
  requestValet: (plate: string) => nuiPost("valet:request", { plate }),

  // Music
  musicSearch: (q: string) => nuiPost("music:search", { q }),
  musicPlay: (id: string) => nuiPost("music:play", { id }),
  musicControl: (action: "pause" | "resume" | "next" | "prev" | "stop") =>
    nuiPost("music:control", { action }),
  musicVolume: (volume: number) => nuiPost("music:volume", { volume }),
  musicMode: (mode: "private" | "proximity") => nuiPost("music:mode", { mode }),

  // Settings
  saveSettings: (settings: Record<string, unknown>) => nuiPost("settings:save", { settings }),

  // Bank
  bankTransfer: (to: string, amount: number) => nuiPost("bank:transfer", { to, amount }),

  // Generic close
  close: () => nuiPost("phone:close"),
};

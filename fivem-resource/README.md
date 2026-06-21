# FiveM Phone — Resource

Premium modular phone UI for **QB-Core**, **Qbox**, and **ESX**.
The React build lives in `web/`; this Lua side wires NUI callbacks
and server events into your framework.

## Install

1. Build the React UI:
   ```bash
   bun install && bun run build
   ```
2. Copy the build output into `web/` of this resource:
   ```bash
   cp -r dist/* path/to/server-data/resources/[phone]/fivem-phone/web/
   ```
3. Drop the whole `fivem-resource/` folder into your `resources/` and add to `server.cfg`:
   ```
   ensure fivem-phone
   ```
4. Open `config.lua` and adjust framework + prices.

## How it talks to the UI

- **JS → Lua** uses `fetch('https://<resource>/<event>', ...)`. See
  `src/lib/phone/nui.ts` for the typed wrapper (`PhoneNUI.call`, `PhoneNUI.sendMessage`, etc.).
- **Lua → JS** uses `SendNUIMessage({ type = 'event', payload = ... })`. The UI
  listens via `onNuiMessage(type, handler)`.

## Implemented NUI callbacks

| Event | File |
| --- | --- |
| `phone:call`, `phone:hangup`, `phone:accept`, `phone:decline`, `phone:mute`, `phone:speaker` | `client/calls.lua` |
| `messages:send`, `messages:share-location` | `client/messages.lua` |
| `contacts:add` / `update` / `delete` / `share` / `share-response` | `client/contacts.lua` |
| `valet:locate`, `valet:request`, `gps:set-waypoint` | `client/valet.lua` |
| `music:play`, `music:control`, `music:volume`, `music:mode`, `music:search` | `client/music.lua` |
| `settings:save` | `client/gps.lua` |

## Server events emitted to the UI (`phone:nui`)

`incoming-call`, `call-accepted`, `call-ended`, `call-declined`,
`message-received`, `share-request`, `valet-arrived`, `valet-located`, `toast`.

## Where to extend

- Persistence (oxmysql): wire `phone:server:addContact`, `phone:server:sendMessage`, etc.
- Music: connect `phone:music:play` to xSound / interact-sound. Proximity mode
  is already routed (`mode = 'proximity'`).
- Dispatch / Jobs / Business / etc. apps render from `PlaceholderApp.tsx`. Replace
  with real screens and add matching NUI callbacks under a new namespace.

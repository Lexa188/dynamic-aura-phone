Config = {}

-- 'auto' detects qb-core, qbx_core, or es_extended automatically.
-- Override with 'qb' | 'qbox' | 'esx' if needed.
Config.Framework = 'auto'

-- Key to open phone (default: F1 = 288)
Config.OpenKey = 288

-- Distance (meters) at which contact-sharing is allowed
Config.ContactShareDistance = 3.0

-- Valet
Config.Valet = {
    Price = 250,
    Cooldown = 120,        -- seconds
    DeliveryTime = 8000,   -- ms
    MaxDistance = 2000.0,  -- meters from player a vehicle can be pulled from
}

-- Music
Config.Music = {
    DefaultVolume = 0.5,
    ProximityRange = 12.0,
    -- Optional integration: xsound, interact-sound, yt-mp3 endpoint
}

-- Notifications routed to: phone NUI, plus optionally ox_lib / qb-core notify
Config.UseFrameworkNotify = true

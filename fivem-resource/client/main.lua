-- ============================================
-- Phone client entrypoint
-- Handles NUI open/close, key binds, and a thin
-- wrapper to SendNUIMessage / RegisterNUICallback.
-- ============================================

local phoneOpen = false

-- Open / close
local function OpenPhone()
    if phoneOpen then return end
    phoneOpen = true
    SetNuiFocus(true, true)
    SendNUIMessage({ type = 'phone:open' })
end

local function ClosePhone()
    if not phoneOpen then return end
    phoneOpen = false
    SetNuiFocus(false, false)
    SendNUIMessage({ type = 'phone:close' })
end

RegisterNUICallback('phone:close', function(_, cb)
    ClosePhone()
    cb({ ok = true })
end)

-- Keybind (F1 by default)
RegisterCommand('+openphone', OpenPhone, false)
RegisterCommand('-openphone', function() end, false)
RegisterKeyMapping('+openphone', 'Open phone', 'keyboard', 'F1')

-- ESC closes phone
CreateThread(function()
    while true do
        if phoneOpen then
            DisableControlAction(0, 200, true) -- ESC
            if IsDisabledControlJustPressed(0, 200) then ClosePhone() end
        end
        Wait(0)
    end
end)

-- Server → client → NUI relay helper
function PhoneNuiMessage(t, payload)
    SendNUIMessage({ type = t, payload = payload })
end
RegisterNetEvent('phone:nui', function(t, payload)
    PhoneNuiMessage(t, payload)
end)

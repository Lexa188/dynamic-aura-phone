-- ============================================
-- Server entrypoint — delegates to framework bridge
-- ============================================
PHONE = {}
PHONE.players  = {}  -- src -> { identifier, charinfo }
PHONE.contacts = {}  -- identifier -> contacts[]
PHONE.messages = {}  -- identifier -> conversations[]
PHONE.calls    = {}  -- active call sessions

RegisterNetEvent('phone:server:saveSettings', function(settings)
    local src = source
    -- TODO: persist to DB (oxmysql / mysql-async)
    print(('[phone] settings saved for %s'):format(src))
end)

RegisterNUICallback('settings:save', function(d, cb)
    TriggerServerEvent('phone:server:saveSettings', d.settings)
    cb({ ok = true })
end)

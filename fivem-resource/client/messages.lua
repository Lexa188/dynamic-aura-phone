RegisterNUICallback('messages:send', function(data, cb)
    TriggerServerEvent('phone:server:sendMessage', data.to, data.body)
    cb({ ok = true })
end)

RegisterNUICallback('messages:share-location', function(data, cb)
    TriggerServerEvent('phone:server:shareLocation', data.to, data.coords)
    cb({ ok = true })
end)

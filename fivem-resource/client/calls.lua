-- Calls bridge

RegisterNUICallback('phone:call', function(data, cb)
    TriggerServerEvent('phone:server:startCall', data.number)
    cb({ ok = true })
end)

RegisterNUICallback('phone:hangup', function(_, cb)
    TriggerServerEvent('phone:server:endCall')
    cb({ ok = true })
end)

RegisterNUICallback('phone:accept', function(_, cb)
    TriggerServerEvent('phone:server:acceptCall')
    cb({ ok = true })
end)

RegisterNUICallback('phone:decline', function(_, cb)
    TriggerServerEvent('phone:server:declineCall')
    cb({ ok = true })
end)

RegisterNUICallback('phone:mute', function(_, cb) cb({ ok = true }) end)
RegisterNUICallback('phone:speaker', function(_, cb) cb({ ok = true }) end)

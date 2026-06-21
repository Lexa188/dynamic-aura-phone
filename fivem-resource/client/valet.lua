RegisterNUICallback('valet:locate', function(d, cb)
    -- Place a waypoint on last known coords (server returns coords via 'phone:nui' event)
    TriggerServerEvent('phone:server:locateVehicle', d.plate)
    cb({ ok = true })
end)

RegisterNUICallback('valet:request', function(d, cb)
    TriggerServerEvent('phone:server:requestValet', d.plate)
    cb({ ok = true })
end)

RegisterNUICallback('gps:set-waypoint', function(d, cb)
    if d and d.coords then
        SetNewWaypoint(d.coords.x + 0.0, d.coords.y + 0.0)
    end
    cb({ ok = true })
end)

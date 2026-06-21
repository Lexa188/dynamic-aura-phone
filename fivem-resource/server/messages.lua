RegisterNetEvent('phone:server:sendMessage', function(to, body)
    local src = source
    local target = PHONE.GetSrcByPhone(to)
    local sender = PHONE.GetPlayer(src)
    if target then
        TriggerClientEvent('phone:nui', target, 'message-received', {
            from = sender and sender.phone or 'Unknown',
            body = body,
            ts   = os.time(),
        })
    end
    -- TODO: persist to DB
end)

RegisterNetEvent('phone:server:shareLocation', function(to, coords)
    local src = source
    local target = PHONE.GetSrcByPhone(to)
    local sender = PHONE.GetPlayer(src)
    if target then
        TriggerClientEvent('phone:nui', target, 'message-received', {
            from   = sender and sender.phone or 'Unknown',
            type   = 'location',
            coords = coords,
            ts     = os.time(),
        })
    end
end)

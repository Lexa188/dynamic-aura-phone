-- Calls server: route by phone number using the framework bridge

RegisterNetEvent('phone:server:startCall', function(number)
    local src = source
    local target = PHONE.GetSrcByPhone(number)
    if not target then
        TriggerClientEvent('phone:nui', src, 'toast', { kind = 'error', text = 'Number unreachable' })
        return
    end
    PHONE.calls[src] = { with = target, started = os.time(), accepted = false }
    PHONE.calls[target] = { with = src,    started = os.time(), accepted = false }

    local caller = PHONE.GetPlayer(src)
    TriggerClientEvent('phone:nui', target, 'incoming-call', {
        from = caller and caller.phone or 'Unknown',
    })
end)

RegisterNetEvent('phone:server:acceptCall', function()
    local src = source
    local c = PHONE.calls[src]
    if not c then return end
    c.accepted = true
    local other = PHONE.calls[c.with]
    if other then other.accepted = true end
    TriggerClientEvent('phone:nui', c.with, 'call-accepted')
    TriggerClientEvent('phone:nui', src,    'call-accepted')
end)

RegisterNetEvent('phone:server:endCall', function()
    local src = source
    local c = PHONE.calls[src]
    if c and c.with then
        TriggerClientEvent('phone:nui', c.with, 'call-ended')
        PHONE.calls[c.with] = nil
    end
    PHONE.calls[src] = nil
end)

RegisterNetEvent('phone:server:declineCall', function()
    local src = source
    local c = PHONE.calls[src]
    if c and c.with then
        TriggerClientEvent('phone:nui', c.with, 'call-declined')
        PHONE.calls[c.with] = nil
    end
    PHONE.calls[src] = nil
end)

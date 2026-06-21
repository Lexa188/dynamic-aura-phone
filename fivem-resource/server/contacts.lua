local pendingShares = {}  -- requestId -> { from, to, contactPayload }

RegisterNetEvent('phone:server:addContact',    function(c)     -- TODO: persist
end)
RegisterNetEvent('phone:server:updateContact', function(id, d) -- TODO: persist
end)
RegisterNetEvent('phone:server:deleteContact', function(id)    -- TODO: persist
end)

RegisterNetEvent('phone:server:shareContact', function(targetSrc, contactId)
    local src = source
    local sender = PHONE.GetPlayer(src)
    -- In a real impl: look up the contact payload from the sender's stored contacts.
    local payload = { name = ('Player %s'):format(src), number = sender and sender.phone or '???' }

    local requestId = ('req-%s-%s'):format(src, os.time())
    pendingShares[requestId] = { from = src, to = targetSrc, payload = payload }

    TriggerClientEvent('phone:nui', targetSrc, 'share-request', {
        requestId = requestId,
        from      = ('Player %s'):format(src),
        contact   = payload,
    })
end)

RegisterNetEvent('phone:server:shareContactResponse', function(requestId, accept)
    local req = pendingShares[requestId]
    if not req then return end
    pendingShares[requestId] = nil
    if accept then
        -- TODO: persist new contact into target's DB row
        TriggerClientEvent('phone:nui', req.from, 'toast', { kind = 'ok', text = 'Contact accepted' })
    else
        TriggerClientEvent('phone:nui', req.from, 'toast', { kind = 'error', text = 'Contact declined' })
    end
end)

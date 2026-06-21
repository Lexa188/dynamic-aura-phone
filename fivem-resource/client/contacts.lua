-- Contacts: add/update/delete + proximity-gated share

local function GetClosestPlayer(maxDist)
    local me   = PlayerPedId()
    local meC  = GetEntityCoords(me)
    local best, bestDist = nil, maxDist
    for _, pid in ipairs(GetActivePlayers()) do
        if pid ~= PlayerId() then
            local ped = GetPlayerPed(pid)
            local d = #(GetEntityCoords(ped) - meC)
            if d < bestDist then best, bestDist = pid, d end
        end
    end
    return best, bestDist
end

RegisterNUICallback('contacts:add',    function(d, cb) TriggerServerEvent('phone:server:addContact', d) cb({ ok = true }) end)
RegisterNUICallback('contacts:update', function(d, cb) TriggerServerEvent('phone:server:updateContact', d.id, d.data) cb({ ok = true }) end)
RegisterNUICallback('contacts:delete', function(d, cb) TriggerServerEvent('phone:server:deleteContact', d.id) cb({ ok = true }) end)

RegisterNUICallback('contacts:share', function(data, cb)
    local target = GetClosestPlayer(Config.ContactShareDistance)
    if not target then
        PhoneNuiMessage('toast', { kind = 'error', text = 'No player nearby' })
        cb({ ok = false }); return
    end
    local serverId = GetPlayerServerId(target)
    TriggerServerEvent('phone:server:shareContact', serverId, data.id)
    cb({ ok = true })
end)

RegisterNUICallback('contacts:share-response', function(d, cb)
    TriggerServerEvent('phone:server:shareContactResponse', d.requestId, d.accept)
    cb({ ok = true })
end)

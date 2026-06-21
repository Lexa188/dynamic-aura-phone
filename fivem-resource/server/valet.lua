local cooldowns = {}  -- src -> until

RegisterNetEvent('phone:server:requestValet', function(plate)
    local src = source
    local now = os.time()
    if cooldowns[src] and cooldowns[src] > now then
        TriggerClientEvent('phone:nui', src, 'toast', { kind = 'error', text = 'Valet on cooldown' })
        return
    end

    local player = PHONE.GetPlayer(src)
    if not player then return end
    if (player.money and player.money.bank or 0) < Config.Valet.Price then
        TriggerClientEvent('phone:nui', src, 'toast', { kind = 'error', text = 'Insufficient funds' })
        return
    end

    -- TODO: charge player via framework, then ask garage script to spawn the vehicle near the player
    cooldowns[src] = now + Config.Valet.Cooldown
    SetTimeout(Config.Valet.DeliveryTime, function()
        TriggerClientEvent('phone:nui', src, 'valet-arrived', { plate = plate })
    end)
end)

RegisterNetEvent('phone:server:locateVehicle', function(plate)
    local src = source
    -- TODO: query your vehicle/garage DB for current coords; for now, return a dummy
    TriggerClientEvent('phone:nui', src, 'valet-located', {
        plate  = plate,
        coords = { x = 215.8, y = -810.2 },
    })
end)

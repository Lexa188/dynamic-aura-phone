-- Music — integrate with your audio resource (xsound, interact-sound, etc.)

RegisterNUICallback('music:play', function(d, cb)
    -- Example: xSound.PlayUrl('phone-music', 'https://yt-dl-stream/' .. d.id, Config.Music.DefaultVolume, false)
    TriggerEvent('phone:music:play', d.id)
    cb({ ok = true })
end)

RegisterNUICallback('music:control', function(d, cb)
    TriggerEvent('phone:music:' .. d.action)
    cb({ ok = true })
end)

RegisterNUICallback('music:volume', function(d, cb)
    TriggerEvent('phone:music:volume', d.volume)
    cb({ ok = true })
end)

RegisterNUICallback('music:mode', function(d, cb)
    TriggerEvent('phone:music:mode', d.mode) -- 'private' | 'proximity'
    cb({ ok = true })
end)

RegisterNUICallback('music:search', function(d, cb)
    -- Hook up your YouTube search backend here.
    cb({ ok = true, results = {} })
end)

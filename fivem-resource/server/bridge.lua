-- ============================================
-- Framework bridge — QB-Core, Qbox, ESX
-- Provides a single API: PHONE.GetPlayer(src) -> { id, charinfo, money }
-- ============================================

local detected = nil
local QBCore, QBX, ESX

local function Detect()
    if Config.Framework == 'qb'   or (Config.Framework == 'auto' and GetResourceState('qb-core')    == 'started') then
        QBCore = exports['qb-core']:GetCoreObject(); detected = 'qb'
    elseif Config.Framework == 'qbox' or (Config.Framework == 'auto' and GetResourceState('qbx_core') == 'started') then
        QBX = exports.qbx_core; detected = 'qbox'
    elseif Config.Framework == 'esx'  or (Config.Framework == 'auto' and GetResourceState('es_extended') == 'started') then
        ESX = exports['es_extended']:getSharedObject(); detected = 'esx'
    end
    print(('[phone] framework: %s'):format(detected or 'NONE'))
end
CreateThread(Detect)

function PHONE.GetPlayer(src)
    if detected == 'qb' then
        local P = QBCore.Functions.GetPlayer(src)
        if not P then return nil end
        return {
            id        = P.PlayerData.citizenid,
            charinfo  = P.PlayerData.charinfo,
            phone     = P.PlayerData.charinfo.phone,
            money     = P.PlayerData.money,
        }
    elseif detected == 'qbox' then
        local P = QBX:GetPlayer(src)
        if not P then return nil end
        return {
            id        = P.PlayerData.citizenid,
            charinfo  = P.PlayerData.charinfo,
            phone     = P.PlayerData.charinfo.phone,
            money     = P.PlayerData.money,
        }
    elseif detected == 'esx' then
        local P = ESX.GetPlayerFromId(src)
        if not P then return nil end
        return {
            id        = P.identifier,
            charinfo  = { firstname = P.get('firstName'), lastname = P.get('lastName') },
            phone     = P.get('phone_number') or P.identifier,
            money     = { cash = P.getMoney(), bank = P.getAccount('bank').money },
        }
    end
    return nil
end

function PHONE.GetSrcByPhone(number)
    for _, pid in ipairs(GetPlayers()) do
        local p = PHONE.GetPlayer(tonumber(pid))
        if p and tostring(p.phone) == tostring(number) then return tonumber(pid) end
    end
    return nil
end

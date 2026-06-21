fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'your-server'
description 'Premium FiveM Phone — QB-Core / Qbox / ESX compatible'
version '1.0.0'

ui_page 'web/index.html'

client_scripts {
    'client/main.lua',
    'client/calls.lua',
    'client/messages.lua',
    'client/contacts.lua',
    'client/valet.lua',
    'client/music.lua',
    'client/gps.lua',
}

server_scripts {
    'server/main.lua',
    'server/bridge.lua',
    'server/calls.lua',
    'server/messages.lua',
    'server/contacts.lua',
    'server/valet.lua',
}

files {
    'web/index.html',
    'web/assets/**/*',
    'config.lua',
}

shared_script 'config.lua'

-- Framework auto-detect happens at runtime in server/bridge.lua
-- Set Config.Framework = 'auto' | 'qb' | 'qbox' | 'esx' in config.lua

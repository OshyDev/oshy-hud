local hudEnabled = true

local function clamp(value, minimum, maximum)
    return math.max(minimum, math.min(maximum, value))
end

RegisterCommand('hud', function()
    hudEnabled = not hudEnabled
end, false)

CreateThread(function()
    while true do
        local player = PlayerId()
        local ped = PlayerPedId()
        local maxHealth = GetEntityMaxHealth(ped) - 100
        local currentHealth = GetEntityHealth(ped) - 100
        local health = maxHealth > 0 and clamp((currentHealth / maxHealth) * 100, 0, 100) or 0
        local armor = clamp(GetPedArmour(ped), 0, 100)
        local stamina = clamp(GetPlayerSprintStaminaRemaining(player), 0, 100)

        SendNUIMessage({
            action = 'update',
            visible = hudEnabled and not IsPauseMenuActive(),
            health = health,
            armor = armor,
            stamina = stamina
        })

        Wait(250)
    end
end)

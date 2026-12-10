const hud = document.getElementById('hud');
const healthStatus = document.querySelector('.status--health');
const armorStatus = document.getElementById('armor-stat');

function clamp(value, maximum = 100) {
    return Math.max(0, Math.min(maximum, Number(value) || 0));
}

function setValue(valueId, fillId, value) {
    const percentage = clamp(value);
    const valueElement = document.getElementById(valueId);
    valueElement.innerHTML = `${Math.round(percentage)}<span>%</span>`;

    if (fillId) {
        document.getElementById(fillId).style.width = `${percentage}%`;
    }

    return percentage;
}

window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.action !== 'update') return;

    hud.classList.toggle('is-visible', Boolean(data.visible));
    hud.setAttribute('aria-hidden', String(!data.visible));

    const health = setValue('health-value', 'health-fill', data.health);
    healthStatus.classList.toggle('is-critical', health <= 25);

    const condition = health > 70 ? 'Optimal' : health > 25 ? 'Injured' : 'Critical';
    document.getElementById('health-condition').textContent = condition;

    const armor = setValue('armor-value', 'armor-fill', data.armor);
    armorStatus.classList.toggle('has-armor', armor > 0);

    setValue('stamina-value', 'stamina-fill', data.stamina);
});

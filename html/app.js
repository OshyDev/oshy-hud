const hud = document.getElementById('hud');
const healthStat = document.querySelector('.stat--health');
const armorStat = document.getElementById('armor-stat');
const healthHearts = document.getElementById('health-hearts');
const hearts = Array.from({ length: 10 }, () => {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>';
    healthHearts.append(heart);
    return heart;
});

function setPercentage(element, value) {
    const percentage = Math.max(0, Math.min(100, Number(value) || 0));
    element.style.width = `${percentage}%`;
    return Math.round(percentage);
}

window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.action !== 'update') return;

    hud.classList.toggle('is-visible', Boolean(data.visible));
    hud.setAttribute('aria-hidden', String(!data.visible));

    const health = Math.round(Math.max(0, Math.min(100, Number(data.health) || 0)));
    document.getElementById('health-value').innerHTML = `${health}<span>%</span>`;
    healthStat.classList.toggle('is-critical', health <= 25);
    const activeHearts = Math.ceil(health / 10);
    hearts.forEach((heart, index) => heart.classList.toggle('is-active', index < activeHearts));
    document.getElementById('health-condition').textContent = health > 70 ? 'OPTIMAL' : health > 25 ? 'INJURED' : 'CRITICAL';

    const armor = setPercentage(document.getElementById('armor-fill'), data.armor);
    document.getElementById('armor-value').innerHTML = `${armor}<span>%</span>`;
    document.getElementById('armor-state').textContent = armor > 0 ? 'PLATES ACTIVE' : 'NOT EQUIPPED';
    armorStat.classList.toggle('has-armor', armor > 0);

    const stamina = setPercentage(document.getElementById('stamina-fill'), data.stamina);
    document.getElementById('stamina-value').textContent = stamina;
});

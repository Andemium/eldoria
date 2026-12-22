// Внутренние вкладки страницы «Состав партии».
const rosterTabs = document.querySelectorAll('[data-roster-tab]');
const rosterPanels = document.querySelectorAll('[data-roster-panel]');

rosterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.rosterTab;

        rosterTabs.forEach(item => {
            const active = item === tab;
            item.classList.toggle('active', active);
            item.setAttribute('aria-selected', String(active));
            item.setAttribute('tabindex', active ? '0' : '-1');
        });

        rosterPanels.forEach(panel => {
            const active = panel.dataset.rosterPanel === target;
            panel.classList.toggle('active', active);
            panel.hidden = !active;
        });
    });
});

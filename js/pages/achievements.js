// Переключение списка достижений выбранного персонажа.
document.querySelectorAll('.char-btn[data-char]').forEach(button => {
    button.addEventListener('click', () => {
        const characterId = button.dataset.char;

        document.querySelectorAll('.char-btn[data-char]').forEach(item => {
            const active = item === button;
            item.classList.toggle('active', active);
            item.setAttribute('aria-pressed', String(active));
        });

        document.querySelectorAll('[data-achievements]').forEach(list => {
            const active = list.dataset.achievements === characterId;
            list.classList.toggle('active', active);
            list.hidden = !active;
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const panels = document.querySelectorAll('.projects .panel');

    panels.forEach(panel => {
        panel.addEventListener('click', (ev) => {
            panel.classList.toggle('web-active');
        });
    });
});

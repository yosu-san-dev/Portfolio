document.addEventListener('DOMContentLoaded', () => {
    
    const panels = document.querySelectorAll('.panel');

    // Panels active function
    panels.forEach(panel => {
        panel.addEventListener('click', (ev) => {
            panel.classList.toggle('web-active');
        });
    });
    // Animation observers

    // Observers
    const observer1 = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if(entry.isIntersecting) {
                entry.target.classList.add("show");
            } else {
                entry.target.classList.remove("show");
            }
        })
    }, { threshold: 0.1 });

    const observer2 = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            panels.forEach((panel, i) => {
                setTimeout(() => {
                panel.classList.add('show');
                }, i * 200); // 200ms between each panel
            });
            }
        });
    }, { threshold: 0.1 });
    
    const observer3 = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                entry.target.classList.add("show");
                }, 400); // delay grows per element
            } else {
                entry.target.classList.remove("show");
            }
        });
    }, { threshold: 0.1 });
    

    // Calls
    const about = document.querySelector(".about");
    observer1.observe(about);
    
    panels.forEach(panel => observer2.observe(panel));

    const tryCards = document.querySelector(".projects p:not(.shiny-text)");
    observer3.observe(tryCards);
});







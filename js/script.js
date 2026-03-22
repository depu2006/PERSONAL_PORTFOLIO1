document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation logic for Sections
    const navLinks = document.querySelectorAll('header nav a[data-target], .cta-button[data-target]');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            
            // Hide all sections
            sections.forEach(sec => {
                sec.classList.remove('active-section');
                sec.classList.add('hidden-content');
            });

            // Remove active-link class from all nav items
            document.querySelectorAll('header nav a').forEach(navLink => {
                navLink.classList.remove('active-link');
            });

            // Show selected section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.remove('hidden-content');
                // Small delay to allow display to apply before opacity transition
                setTimeout(() => {
                    targetSection.classList.add('active-section');
                    // Retrigger animations
                    const animatedItems = targetSection.querySelectorAll('.reveal-on-load');
                    animatedItems.forEach((item, index) => {
                        item.style.animationDelay = `${index * 0.15}s`;
                        item.classList.add('fade-in-up');
                    });
                }, 10);
            }

            // Highlight corresponding nav link
            if (link.tagName.toLowerCase() === 'a' && link.closest('nav')) {
                link.classList.add('active-link');
            } else {
                // If a CTA button was clicked, find the actual nav link and highlight it
                const correspondingNavLink = document.querySelector(`header nav a[data-target="${targetId}"]`);
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active-link');
                }
            }
        });
    });

    // 2. Tab logic inside the About Section
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabLinks.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            tabLinks.forEach(t => t.classList.remove('active-tab'));
            tabPanels.forEach(p => p.classList.remove('active-panel'));

            // Add active class to clicked tab
            tab.classList.add('active-tab');

            // Show corresponding panel
            const panelId = tab.getAttribute('data-tab');
            const targetPanel = document.getElementById(panelId);
            targetPanel.classList.add('active-panel');

            // Trigger stagger animation for inner elements
            const panelItems = targetPanel.querySelectorAll('.skill-category, .timeline-item');
            panelItems.forEach((item, idx) => {
                item.style.animation = 'none';
                item.offsetHeight; // trigger reflow
                item.style.animation = `fadeInTab 0.5s ease forwards ${idx * 0.1}s`;
                item.style.opacity = '0';
            });
        });
    });

    // 3. Initialize Vanilla Tilt for 3D Cards
    if (typeof VanillaTilt !== 'undefined') {
        // Auto-add classes for smooth reveal
        document.querySelectorAll('.modern-project-card, .achievement-card, .skill-category, .timeline-item').forEach(el => {
            el.classList.add('reveal-on-load');
        });

        VanillaTilt.init(document.querySelectorAll(".modern-project-card, .achievement-card, .skill-category"), {
            max: 12,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            scale: 1.02
        });
    }

});
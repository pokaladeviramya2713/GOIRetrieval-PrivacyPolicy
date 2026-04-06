document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Progress Bar
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        scrollProgress.style.width = `${progress}%`;
    });

    // 2. Intersection Observer for Reveal Animations
    const sections = document.querySelectorAll('.policy-section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => revealObserver.observe(section));

    // 3. Smooth Scroll and Active Navigation
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const sectionIds = Array.from(navLinks).map(link => link.getAttribute('href'));

    window.addEventListener('scroll', () => {
        let currentSection = '';
        const scrollPosition = window.scrollY + 150;

        sectionIds.forEach(id => {
            const section = document.querySelector(id);
            if (section && section.offsetTop <= scrollPosition) {
                currentSection = id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentSection) {
                link.classList.add('active');
            }
        });
    });

    // 4. Logo Animation (Subtle)
    const logo = document.querySelector('.logo');
    logo.addEventListener('mouseover', () => {
        logo.style.transform = 'scale(1.05)';
        logo.style.transition = 'transform 0.3s ease';
    });
    logo.addEventListener('mouseleave', () => {
        logo.style.transform = 'scale(1)';
    });

    // 5. Contact Button Hover
    const contactBtn = document.querySelector('.primary-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            alert('Privacy inquiry feature coming soon. Please contact us via email.');
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Serving Sequence Logic
    const overlay = document.getElementById('serving-overlay');
    const container = document.querySelector('.container');
    const servingText = document.querySelector('.serving-text');

    if (overlay) {
        // Initial state: hide menu container
        container.style.opacity = '0';
        container.style.visibility = 'hidden';

        // Check if seen session-based
        if (sessionStorage.getItem('visited')) {
            overlay.style.display = 'none';
            container.style.opacity = '1';
            container.style.visibility = 'visible';
        } else {
            // Show sequence
            setTimeout(() => servingText.classList.add('serving-text-visible'), 200);

            // Exit sequence after items have dropped
            setTimeout(() => {
                overlay.classList.add('overlay-exit');
                setTimeout(() => {
                    overlay.style.display = 'none';
                    container.style.opacity = '1';
                    container.style.visibility = 'visible';
                    sessionStorage.setItem('visited', 'true');
                }, 400); // glitchExit duration
            }, 2000); // wait for drops to finish
        }
    }

    // Reveal animations on scroll
    const sections = document.querySelectorAll('.menu-section');
    
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });

    // Active category highlight
    // Smooth Scrolling & Reveal Animation
    const categoryLinks = document.querySelectorAll('.categories a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Remove existing reveal classes
                document.querySelectorAll('.menu-section').forEach(s => s.classList.remove('section-reveal'));
                
                // Scroll to section
                targetSection.scrollIntoView({ behavior: 'smooth' });
                
                // Trigger reveal animation after a tiny delay to ensure it's visible during/after scroll
                setTimeout(() => {
                    targetSection.classList.add('section-reveal');
                }, 100);
            }
        });
    });

    // Active category highlight (for scroll)
    const navLinks = document.querySelectorAll('.categories a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
                link.style.color = 'var(--accent-color)';
            } else {
                link.style.color = 'var(--text-secondary)';
            }
        });

        // Parallax Effect
        const parallaxBg = document.getElementById('parallax-bg');
        if (parallaxBg) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.15;
            // Use transform for performance, preserving the initial centering
            // parallaxBg.style.transform = `translate(-50%, calc(-50% + ${rate}px))`;
        }
    });
});

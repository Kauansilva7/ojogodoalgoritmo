document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    if (mobileToggle) mobileToggle.addEventListener('click', toggleMenu);
    if (closeMenu) closeMenu.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const fadeUpElements = document.querySelectorAll('.fade-up');
    const fadeInElements = document.querySelectorAll('.fade-in-slow');

    fadeUpElements.forEach(el => observer.observe(el));
    fadeInElements.forEach(el => observer.observe(el));

    // --- Navbar Blur Effect on Scroll ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 17, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
        } else {
            navbar.style.background = 'rgba(5, 5, 17, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Generic Modal Logic ---
    function setupModal(modalId, triggerSelector) {
        const modal = document.getElementById(modalId);
        const triggers = document.querySelectorAll(triggerSelector);
        const closeBtn = modal.querySelector('.close-modal');

        if (!modal) return;

        // Open
        triggers.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = "block";
                document.body.style.overflow = "hidden";
            });
        });

        // Close via button
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = "none";
                document.body.style.overflow = "";
            });
        }

        // Close via outside click
        window.addEventListener('click', (event) => {
            if (event.target == modal) {
                modal.style.display = "none";
                document.body.style.overflow = "";
            }
        });
    }

    // Initialize Modals
    setupModal("terms-modal", "#open-terms");
    setupModal("about-modal", ".open-about-trigger, #open-about");
    // --- Modules Slider Scroll Logic ---
    const slider = document.getElementById('modules-slider');
    const nextBtn = document.getElementById('slider-next');
    const prevBtn = document.getElementById('slider-prev');

    if (slider) {
        // Função para atualizar visibilidade das setas
        const updateArrows = () => {
            if (prevBtn) {
                const isAtStart = slider.scrollLeft <= 5;
                prevBtn.style.opacity = isAtStart ? '0' : '1';
                prevBtn.style.visibility = isAtStart ? 'hidden' : 'visible';
                prevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
            }
            if (nextBtn) {
                const isAtEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5;
                nextBtn.style.opacity = isAtEnd ? '0' : '1';
                nextBtn.style.visibility = isAtEnd ? 'hidden' : 'visible';
                nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
            }
        };

        // Função comum para scroll (Rola o conteúdo visível ou um valor fixo de impacto)
        const doScroll = (direction) => {
            const isMobile = window.innerWidth <= 768;
            const scrollAmount = isMobile ? slider.clientWidth * 0.9 : slider.clientWidth * 0.8;
            slider.scrollBy({
                left: direction === 'next' ? scrollAmount : -scrollAmount,
                behavior: 'smooth'
            });
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                doScroll('next');
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                doScroll('prev');
            });
        }

        // Listener de scroll para as setas
        slider.addEventListener('scroll', updateArrows);

        // Inicializar visibilidade
        updateArrows();

        // Wheel scroll improvement (opcional, mas mantido)
        slider.addEventListener('wheel', (evt) => {
            if (Math.abs(evt.deltaY) > Math.abs(evt.deltaX)) {
                evt.preventDefault();
                slider.scrollLeft += evt.deltaY;
            }
        }, { passive: false });

        // Atualizar no redimensionamento da janela
        window.addEventListener('resize', updateArrows);
    }
});

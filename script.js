document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    function toggleMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    if (mobileToggle) mobileToggle.addEventListener('click', toggleMenu);
    if (closeMenu) closeMenu.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // --- Intersection Observer para Animações ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up, .fade-in-slow').forEach(el => observer.observe(el));

    // --- Efeito Transparente na Navbar ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 17, 0.95)';
        } else {
            navbar.style.background = 'rgba(5, 5, 17, 0.8)';
        }
    });

    // --- Modais ---
    function setupModal(modalId, triggerSelector) {
        const modal = document.getElementById(modalId);
        const triggers = document.querySelectorAll(triggerSelector);
        const closeBtn = modal?.querySelector('.close-modal');
        if (!modal) return;
        triggers.forEach(btn => btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = "block";
            document.body.style.overflow = "hidden";
        }));
        closeBtn?.addEventListener('click', () => {
            modal.style.display = "none";
            document.body.style.overflow = "";
        });
        window.addEventListener('click', (e) => {
            if (e.target == modal) {
                modal.style.display = "none";
                document.body.style.overflow = "";
            }
        });
    }
    setupModal("terms-modal", "#open-terms");
    setupModal("about-modal", ".open-about-trigger, #open-about");

    // --- LOGICA DO SLIDER (ESTRUTURA ROBUSTA) ---
    const slider = document.getElementById('modules-slider');
    const nextBtn = document.getElementById('slider-next');
    const prevBtn = document.getElementById('slider-prev');

    if (slider && nextBtn && prevBtn) {
        const updateArrows = () => {
            const sl = slider.scrollLeft;
            const max = slider.scrollWidth - slider.clientWidth;

            // Botão Voltar
            if (sl > 20) {
                prevBtn.style.opacity = '1';
                prevBtn.style.visibility = 'visible';
                prevBtn.style.pointerEvents = 'auto';
            } else {
                prevBtn.style.opacity = '0';
                prevBtn.style.visibility = 'hidden';
                prevBtn.style.pointerEvents = 'none';
            }

            // Botão Próximo
            if (sl < max - 20) {
                nextBtn.style.opacity = '1';
                nextBtn.style.visibility = 'visible';
                nextBtn.style.pointerEvents = 'auto';
            } else {
                nextBtn.style.opacity = '0';
                nextBtn.style.visibility = 'hidden';
                nextBtn.style.pointerEvents = 'none';
            }
        };

        const doScroll = (dir) => {
            const move = slider.clientWidth * 0.8;
            const target = dir === 'next' ? slider.scrollLeft + move : slider.scrollLeft - move;

            slider.scrollTo({
                left: target,
                behavior: 'smooth'
            });

            // Forçar atualização das setas após a animação
            setTimeout(updateArrows, 600);
        };

        nextBtn.onclick = (e) => {
            e.preventDefault();
            doScroll('next');
        };

        prevBtn.onclick = (e) => {
            e.preventDefault();
            doScroll('prev');
        };

        slider.onscroll = updateArrows;
        window.onresize = updateArrows;

        // Inicializar com delay para garantir que o layout carregou
        setTimeout(updateArrows, 500);

        // Scroll com a roda do mouse lateral
        slider.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                slider.scrollLeft += e.deltaY;
            }
        }, { passive: true });
    }
});

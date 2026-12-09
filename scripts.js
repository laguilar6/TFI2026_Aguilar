document.addEventListener("DOMContentLoaded", () => {
    /* ==========================================
       1. LENIS (SCROLL SUAVE)
       ========================================== */
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // CONECTAMOS LENIS CON GSAP SCROLLTRIGGER
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    /* ==========================================
       2. PARALLAX (GSAP)
       ========================================== */
    gsap.utils.toArray('.hero-media img').forEach((img) => {
        gsap.fromTo(img, 
            { y: "0%" },   // Arranca en su posición original (top: -15%)
            {
                y: "30%",  // Baja un 30% de su tamaño (aprovechando el height: 130%)
                ease: "none",
                scrollTrigger: {
                    trigger: img.closest('.hero'),
                    start: "top bottom", // Empieza cuando la sección entra por abajo
                    end: "bottom top",   // Termina cuando la sección sale por arriba
                    scrub: true
                }
            }
        );
    });

    /* ==========================================
       3. SCROLL INFINITO (SALTO AL INICIO)
       ========================================== */
    const loopSection = document.getElementById('seccion-loop');
    if (loopSection) {
        ScrollTrigger.create({
            trigger: loopSection,
            start: "top top", // Cuando el bloque fantasma llega arriba
            onEnter: () => {
                // Salto instantáneo al inicio
                lenis.scrollTo(0, { immediate: true });
            }
        });
    }

    /* ==========================================
       4. AUDIO
       ========================================== */
    const soundToggle = document.getElementById('sound-toggle');
    const bgAudio = document.getElementById('bg-audio');
    const iconMute = document.getElementById('icon-mute');
    const iconSound = document.getElementById('icon-sound');

    if (soundToggle && bgAudio) {
        bgAudio.volume = 0.5;
        soundToggle.addEventListener('click', () => {
            if (bgAudio.paused) {
                bgAudio.play();
                iconMute.style.display = 'none';
                iconSound.style.display = 'block';
            } else {
                bgAudio.pause();
                iconMute.style.display = 'block';
                iconSound.style.display = 'none';
            }
        });
    }
});
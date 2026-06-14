// Menunggu seluruh dokumen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Animasi langsung saat halaman pertama kali dibuka (Hero Section)
    const heroSection = document.querySelector('.animate-on-load');
    if (heroSection) {
        setTimeout(() => {
            heroSection.classList.add('visible');
        }, 100);
    }

    // 2. Animasi saat di-scroll (About, Info Kompetisi, Sponsor)
    const scrollElements = document.querySelectorAll('.scroll-animate');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
    };

    const displayScrollElement = (element) => {
        element.classList.add('visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        })
    }

    // Jalankan pengecekan saat user men-scroll layar
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });

    // Jalankan sekali saat halaman pertama kali dibuka untuk elemen yang sudah terlihat di layar
    handleScrollAnimation();
});
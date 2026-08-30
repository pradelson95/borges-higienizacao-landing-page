document.addEventListener("DOMContentLoaded", () => {
    // 1. ANIMACIÓN REVEAL AL DESLIZAR (SCROLL)
    const observerOptions = {
        root: null,
        threshold: 0.2 // Se activa cuando el 20% del elemento entra en pantalla
    };


    // 2. INICIALIZACIÓN DEL MAPA INTERACTIVO (Itapevi, SP)
    const mapElement = document.getElementById("map");
    if (mapElement) {
        const lat = -23.5489;
        const lng = -46.9322;

        const map = L.map("map", {
            scrollWheelZoom: false
        }).setView([lat, lng], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        L.marker([lat, lng])
            .addTo(map)
            .bindPopup("<b>BORGES Higienização</b><br>Atendemos em Itapevi e região.")
            .openPopup();
    }

    // 3. RESPUESTA TÁCTIL EN TARJETAS PARA MÓVILES
    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
        card.addEventListener("touchstart", () => {
            card.classList.add("touch-active");
        }, { passive: true });

        card.addEventListener("touchend", () => {
            setTimeout(() => {
                card.classList.remove("touch-active");
            }, 300);
        }, { passive: true });
    });
});

// ==========================================
    // SLIDER AUTOMÁTICO - TRABALHOS FEITOS
    // ==========================================
    const track = document.getElementById("sliderTrack");
    const dots = document.querySelectorAll("#sliderDots .dot");
    const totalSlides = dots.length;
    let currentIndex = 0;
    const slideInterval = 3500; // Cambia cada 3.5 segundos

    function updateSlider(index) {
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Actualizar estado activo de los puntos
        dots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === currentIndex);
        });
    }

    function nextSlide() {
        const nextIndex = (currentIndex + 1) % totalSlides;
        updateSlider(nextIndex);
    }

    // Temporizador para cambio automático
    let autoSlide = setInterval(nextSlide, slideInterval);

    // Cambio manual al hacer clic en los puntos
    dots.forEach((dot) => {
        dot.addEventListener("click", (e) => {
            const index = parseInt(e.target.getAttribute("data-index"));
            updateSlider(index);
            // Reiniciar el temporizador tras interacción manual
            clearInterval(autoSlide);
            autoSlide = setInterval(nextSlide, slideInterval);
        });
    });

    document.addEventListener("DOMContentLoaded", () => {
    // 1. ANIMACIÓN REVEAL E ILUMINACIÓN AL HACER SCROLL
    const observerOptions = {
        root: null,
        threshold: 0.25 // Se activa cuando el 25% del título entra en pantalla
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // ==========================================
    // ESTADO DEL BOTÓN DE DESCARGA
    // ==========================================
    const downloadBtn = document.getElementById("downloadBtn");

    if (downloadBtn) {
        const originalText = downloadBtn.innerHTML;

        downloadBtn.addEventListener("click", function () {
            // Cambia el estado a "Baixando..."
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Baixando...';
            downloadBtn.style.pointerEvents = "none"; // Evita clics repetidos durante la descarga

            // Regresa al texto original tras simular el tiempo de inicio de descarga
            setTimeout(() => {
                downloadBtn.innerHTML = originalText;
                downloadBtn.style.pointerEvents = "auto";
            }, 1000); // 1 segundo (ajustable según el peso del video)
        });
    }

    const revealElements = document.querySelectorAll(".reveal-title, .glow-title");
    revealElements.forEach((el) => revealObserver.observe(el));

    // 2. SLIDER AUTOMÁTICO DE TRABALHOS FEITOS
    const track = document.getElementById("sliderTrack");
    const dots = document.querySelectorAll("#sliderDots .dot");

    if (track && dots.length > 0) {
        const totalSlides = dots.length;
        let currentIndex = 0;
        const slideInterval = 3500;

        function updateSlider(index) {
            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            dots.forEach((dot, idx) => {
                dot.classList.toggle("active", idx === currentIndex);
            });
        }

        function nextSlide() {
            const nextIndex = (currentIndex + 1) % totalSlides;
            updateSlider(nextIndex);
        }

        let autoSlide = setInterval(nextSlide, slideInterval);

        dots.forEach((dot) => {
            dot.addEventListener("click", (e) => {
                const index = parseInt(e.target.getAttribute("data-index"));
                updateSlider(index);
                clearInterval(autoSlide);
                autoSlide = setInterval(nextSlide, slideInterval);
            });
        });
    }

    // 3. INICIALIZACIÓN DEL MAPA INTERACTIVO (Itapevi, SP)
    const mapElement = document.getElementById("map");
    if (mapElement) {
        const lat = -23.5489;
        const lng = -46.9322;

        const map = L.map("map", {
            scrollWheelZoom: false
        }).setView([lat, lng], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        L.marker([lat, lng])
            .addTo(map)
            .bindPopup("<b>BORGES Higienização</b><br>Atendemos em Itapevi e região.")
            .openPopup();
    }
});

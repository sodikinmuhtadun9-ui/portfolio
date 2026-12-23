document.addEventListener("DOMContentLoaded", function () {
    console.log("Portofolio Sodikin Muhtadun berhasil dimuat!");

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 60) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("text-indigo-600", "font-semibold");
            if (current && link.getAttribute("href").includes(current)) {
                link.classList.add("text-indigo-600", "font-semibold");
            }
        });
    });


    const catalogImages = [
        "assets/katalog1.png", 
        "assets/katalog2.png", 
        "assets/katalog3.png"
    ];

    let currentIndex = 0;
    const sliderImg = document.getElementById("slider-img");

    if (sliderImg) {
        setInterval(() => {
            currentIndex = (currentIndex + 1) % catalogImages.length;
            sliderImg.src = catalogImages[currentIndex];
        }, 3000);
    }
});

const track = document.getElementById('portfolioTrack');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

if (track && prevBtn && nextBtn) {
    const scrollAmount = 360;

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
}

const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
            b.classList.remove('active', 'bg-white', 'text-black');
            b.classList.add('bg-white/10', 'text-gray-200');
        });
        btn.classList.add('active', 'bg-white', 'text-black');
        btn.classList.remove('bg-white/10', 'text-gray-200');

        const filter = btn.getAttribute('data-filter');

        cards.forEach((card) => {
            const categories = card.getAttribute('data-category').split(' ');
            if (filter === 'all' || categories.includes(filter)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });

        if (track) track.scrollTo({ left: 0, behavior: 'smooth' });
    });
});

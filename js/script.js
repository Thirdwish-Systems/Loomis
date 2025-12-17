
// --- LOGICA DECK / PRESENTACIÓN ---
const sections = ['hero', 'vision', 'solucion', 'arquitectura', 'trazabilidad', 'gobierno', 'plan'];
let currentSectionIndex = 0;
let isPresentationMode = false;

function toggleMode() {
    isPresentationMode = !isPresentationMode;
    document.body.classList.toggle('presentation-mode');

    const btn = document.getElementById('modeToggle');
    const navBtns = [document.getElementById('prevBtn'), document.getElementById('nextBtn')];

    if (isPresentationMode) {
        btn.innerText = "✖ Salir";
        btn.style.background = "#ef4444";
        navBtns.forEach(b => b.style.display = 'flex');
        scrollToSection(currentSectionIndex); // Snap to current
    } else {
        btn.innerText = "📺 Modo Presentación";
        btn.style.background = "var(--accent)";
        navBtns.forEach(b => b.style.display = 'none');
    }
}

function scrollToSection(index) {
    if (index >= 0 && index < sections.length) {
        document.getElementById(sections[index]).scrollIntoView({ behavior: 'smooth' });
        currentSectionIndex = index;
        updateProgress();
    }
}

function nextSlide() {
    if (currentSectionIndex < sections.length - 1) {
        currentSectionIndex++;
        scrollToSection(currentSectionIndex);
    }
}

function prevSlide() {
    if (currentSectionIndex > 0) {
        currentSectionIndex--;
        scrollToSection(currentSectionIndex);
    }
}

// Teclado
document.addEventListener('keydown', (e) => {
    if (!isPresentationMode) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSlide();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSlide();
    if (e.key === 'Escape') toggleMode();
});

// Scroll Progress & Active Nav
function updateProgress() {
    if (isPresentationMode) return; // Don't update on manual scroll in deck mode

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";

    // Update active nav link
    sections.forEach((sec, idx) => {
        const el = document.getElementById(sec);
        const rect = el.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
            currentSectionIndex = idx;
            document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
            document.querySelector(`nav a[href="#${sec}"]`)?.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateProgress);
updateProgress(); // Init

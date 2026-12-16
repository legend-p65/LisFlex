const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const searchInput = document.querySelector(".search");
const artistCards = [...document.querySelectorAll(".artist-card")];
const resultCount = document.querySelector(".result-count");
const emptyState = document.querySelector(".empty-state");
const clearFilter = document.querySelector(".clear-filter");
const toast = document.querySelector(".toast");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", isOpen);
});

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");
    });
});

// Keep the current navigation link highlighted while scrolling
const sections = [...document.querySelectorAll("main section[id]")];
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (activeLink) {
                navItems.forEach((link) => link.classList.remove("active"));
                activeLink.classList.add("active");
            }
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach((section) => observer.observe(section));

// Search artists by name or genre
function filterArtists(searchTerm = "", genre = "") {
    const term = searchTerm.trim().toLowerCase();
    let visibleCount = 0;

    artistCards.forEach((card) => {
        const name = card.dataset.name.toLowerCase();
        const cardGenre = card.dataset.genre.toLowerCase();
        const matchesSearch = name.includes(term) || cardGenre.includes(term);
        const matchesGenre = !genre || cardGenre === genre.toLowerCase();
        const isVisible = matchesSearch && matchesGenre;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleCount += 1;
        }
    });

    resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "artist" : "artists"}`;
    emptyState.hidden = visibleCount !== 0;
    clearFilter.hidden = visibleCount === artistCards.length;
}

searchInput.addEventListener("input", () => {
    filterArtists(searchInput.value);
});

document.querySelectorAll(".genre-button").forEach((button) => {
    button.addEventListener("click", () => {
        const genre = button.dataset.genre;
        searchInput.value = "";
        filterArtists("", genre);
        document.querySelector("#artists").scrollIntoView({ behavior: "smooth" });
        showToast(`Showing ${genre} artists`);
    });
});

clearFilter.addEventListener("click", () => {
    searchInput.value = "";
    filterArtists();
});

// Newsletter front-end feedback
document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = document.querySelector("#newsletter-email");

    if (!emailInput.checkValidity()) {
        emailInput.reportValidity();
        return;
    }

    showToast("Thanks for your interest! Newsletter sign-up needs a mailing service to go live.");
    event.currentTarget.reset();
});

// Small feedback message used by the interactive controls
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3200);
}

document.querySelector("#year").textContent = new Date().getFullYear();
filterArtists();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const searchInput = document.querySelector(".search");
const artistGrid = document.querySelector("#artist-grid");
const resultCount = document.querySelector(".result-count");
const emptyState = document.querySelector(".empty-state");
const clearFilter = document.querySelector(".clear-filter");
const toast = document.querySelector(".toast");
let artists = [];
let activeGenre = "";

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
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));

function createArtistCard(artist, index) {
    const card = document.createElement("article");
    card.className = "artist-card";
    card.dataset.name = artist.name;
    card.dataset.genre = artist.genre;

    const imageWrap = document.createElement("div");
    imageWrap.className = "artist-image";

    const image = document.createElement("img");
    image.src = artist.image;
    image.alt = artist.name;
    image.loading = "lazy";
    image.onerror = () => imageWrap.classList.add("image-missing");

    const number = document.createElement("span");
    number.className = "artist-index";
    number.textContent = String(index + 1).padStart(2, "0");
    imageWrap.append(image, number);

    const info = document.createElement("div");
    info.className = "artist-info";

    const tag = document.createElement("p");
    tag.className = "artist-genre";
    tag.textContent = artist.tag;

    const name = document.createElement("h3");
    name.textContent = artist.name;

    const profile = document.createElement("a");
    profile.className = "profile-link";
    profile.href = artist.profile;
    profile.target = "_blank";
    profile.rel = "noopener noreferrer";
    profile.append(document.createTextNode("Artist profile "));
    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    profile.append(arrow);

    info.append(tag, name, profile);
    card.append(imageWrap, info);
    return card;
}

function renderArtists() {
    const term = searchInput.value.trim().toLowerCase();
    const filtered = artists.filter((artist) => {
        const matchesSearch = artist.name.toLowerCase().includes(term) || artist.genre.toLowerCase().includes(term);
        const matchesGenre = !activeGenre || artist.genre.toLowerCase() === activeGenre.toLowerCase();
        return matchesSearch && matchesGenre;
    });

    artistGrid.replaceChildren(...filtered.map((artist) => createArtistCard(artist, artists.indexOf(artist))));
    resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "artist" : "artists"}`;
    emptyState.hidden = filtered.length !== 0;
    clearFilter.hidden = filtered.length === artists.length && !activeGenre && !term;
}

async function loadArtists() {
    try {
        const response = await fetch("artists.json");
        if (!response.ok) throw new Error("Artist data could not be loaded.");
        const data = await response.json();
        if (!Array.isArray(data.artists)) throw new Error("The artists.json format is invalid.");
        artists = data.artists;
        renderArtists();
    } catch (error) {
        resultCount.textContent = "Unavailable";
        emptyState.hidden = false;
        emptyState.textContent = "Artist data could not load. Please open LisFlex through GitHub Pages or a local web server.";
        console.error("LisFlex JSON error:", error);
    }
}

searchInput.addEventListener("input", renderArtists);

document.querySelectorAll(".genre-button").forEach((button) => {
    button.addEventListener("click", () => {
        activeGenre = button.dataset.genre;
        searchInput.value = "";
        renderArtists();
        document.querySelector("#artists").scrollIntoView({ behavior: "smooth" });
        showToast(`Showing ${activeGenre} artists`);
    });
});

clearFilter.addEventListener("click", () => {
    searchInput.value = "";
    activeGenre = "";
    renderArtists();
});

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

let toastTimer;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

document.querySelector("#year").textContent = new Date().getFullYear();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js", { scope: "./" })
            .catch((error) => console.error("LisFlex service worker registration failed:", error));
    });
}

loadArtists();

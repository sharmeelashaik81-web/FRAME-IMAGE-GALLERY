// ===================================
// FRAME - VISUAL STORIES
// Image Gallery JavaScript
// ===================================
// 18 GALLERY IMAGES
const images = [

    // NATURE (5)
    {
        title: "Into the Wild",
        category: "nature",
        url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"
    },
    {
        title: "Mountain Dreams",
        category: "nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    },
    {
        title: "Ocean Escape",
        category: "nature",
        url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900"
    },
    {
        title: "Forest Whispers",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },
    {
        title: "Desert Silence",
        category: "nature",
        url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900"
    },

    // WILDLIFE (4)

    {
        title: "The Silent Hunter",
        category: "wildlife",
        url: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=900"
    },
    {
        title: "Wild Eyes",
        category: "wildlife",
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900"
    },
    {
        title: "King of the Jungle",
        category: "wildlife",
        url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=900"
    },
    {
        title: "Gentle Giant",
        category: "wildlife",
        url: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=900"
    },

    // ARCHITECTURE (4)

    {
        title: "Urban Geometry",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },
    {
        title: "Concrete Dreams",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },
    {
        title: "Modern Lines",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900"
    },
    {
        title: "City Lights",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900"
    },

    // TRAVEL (5)

    {
        title: "Wander Often",
        category: "travel",
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
    },
    {
        title: "Golden Journey",
        category: "travel",
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"
    },
    {
        title: "Lost in Paradise",
        category: "travel",
        url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900"
    },
    {
        title: "Hidden Streets",
        category: "travel",
        url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900"
    },
    {
        title: "Coastal Dreams",
        category: "travel",
        url: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=900"
    }

];


// HTML ELEMENTS

const gallery = document.getElementById("gallery-grid");
const search = document.getElementById("search");
const count = document.getElementById("image-count");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCategory = document.getElementById("lightbox-category");
const lightboxCounter = document.getElementById("lightbox-counter");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
// VARIABLES
let activeFilter = "all";
let currentImages = [];
let currentIndex = 0;
// DISPLAY IMAGES

function displayImages() {

    const keyword = search.value.toLowerCase().trim();

    currentImages = images.filter(image => {

        const categoryMatch =
            activeFilter === "all" ||
            image.category === activeFilter;

        const searchMatch =
            image.title.toLowerCase().includes(keyword);

        return categoryMatch && searchMatch;

    });

    gallery.innerHTML = "";

    count.textContent =
        currentImages.length + " VISUAL STORIES";

    if (currentImages.length === 0) {

        gallery.innerHTML =
            '<p class="empty-message">No frames found. Try another search.</p>';

        return;
    }

    currentImages.forEach((image, index) => {
        const card = document.createElement("div");
        card.className = "gallery-item";
        const img = document.createElement("img");
        img.src = image.url;
        img.alt = image.title;
        img.loading = "lazy";
        const overlay = document.createElement("div");
        overlay.className = "gallery-overlay";
        const category = document.createElement("span");
        category.textContent = image.category;
        const title = document.createElement("h3");
        title.textContent = image.title;

        overlay.appendChild(category);
        overlay.appendChild(title);

        card.appendChild(img);
        card.appendChild(overlay);

        card.addEventListener("click", function () {

            openLightbox(index);

        });

        gallery.appendChild(card);

    });

}
// CATEGORY FILTERS

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelector(".filter-btn.active")
            ?.classList.remove("active");

        this.classList.add("active");

        activeFilter = this.dataset.filter;

        displayImages();

    });

});
// SEARCH FUNCTION
search.addEventListener("input", displayImages);
// OPEN LIGHTBOX
function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}
// UPDATE LIGHTBOX
function updateLightbox() {
    const image = currentImages[currentIndex];
    if (!image) return;
    lightboxImg.src = image.url;
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category;
    lightboxCounter.textContent =
        (currentIndex + 1) + " / " + currentImages.length;

}
// NEXT IMAGE
function nextImage() {

    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex + 1) % currentImages.length;

    updateLightbox();
}
// PREVIOUS IMAGE

function previousImage() {

    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex - 1 + currentImages.length) %
        currentImages.length;

    updateLightbox();

}


// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


// BUTTON EVENTS

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);

closeBtn.addEventListener("click", closeLightbox);


// CLICK OUTSIDE TO CLOSE

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        previousImage();

    }

    if (event.key === "Escape") {

        closeLightbox();
    }
});
// INITIALIZE GALLERY
displayImages();
console.log("FRAME Gallery Loaded Successfully!");
console.log("Total Images:", images.length);
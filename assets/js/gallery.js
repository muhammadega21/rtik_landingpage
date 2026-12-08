const menuToggle = document.getElementById("gallery-menu-toggle");
const mobileMenu = document.getElementById("gallery-mobile-menu");

function closeMobileMenu() {
  if (!mobileMenu) return;

  mobileMenu.classList.remove("show");

  if (menuToggle) {
    menuToggle.src = "./assets/img/menu.svg";
  }

  setTimeout(() => {
    if (!mobileMenu.classList.contains("show")) {
      mobileMenu.style.display = "none";
    }
  }, 300);
}

menuToggle?.addEventListener("click", (event) => {
  event.stopPropagation();

  if (mobileMenu.classList.contains("show")) {
    closeMobileMenu();
    return;
  }

  mobileMenu.style.display = "flex";
  void mobileMenu.offsetWidth;
  mobileMenu.classList.add("show");
  menuToggle.src = "./assets/img/x.svg";
});

document.addEventListener("click", (event) => {
  if (
    mobileMenu &&
    mobileMenu.classList.contains("show") &&
    !event.target.closest(".nav-mobile")
  ) {
    closeMobileMenu();
  }
});

document.querySelectorAll("#gallery-mobile-menu a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Lightbox with Prev/Next navigation
const lightbox = document.getElementById("gallery-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

let currentIndex = 0;

function showLightboxAt(index) {
  if (!lightbox || !lightboxImage || !galleryItems.length) return;

  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  const image = item.dataset.image || "";
  const title = item.dataset.title || "Preview gambar";

  lightboxImage.src = image;
  lightboxImage.alt = title;
  if (lightboxTitle) lightboxTitle.textContent = title;
  if (lightboxCounter) {
    lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  }
  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    showLightboxAt(index);
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", (e) => {
  e.stopPropagation();
  showLightboxAt(currentIndex - 1);
});
lightboxNext?.addEventListener("click", (e) => {
  e.stopPropagation();
  showLightboxAt(currentIndex + 1);
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox?.classList.contains("show")) return;

  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    showLightboxAt(currentIndex - 1);
  } else if (event.key === "ArrowRight") {
    showLightboxAt(currentIndex + 1);
  }
});

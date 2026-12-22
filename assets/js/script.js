const navbar = document.querySelector("nav");
const header = document.querySelector("header");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link a");
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.querySelector(".nav-mobile-menu");
const kegiatanCards = document.querySelectorAll("#kegiatan .card");
const seeMoreBtn = document.getElementById("see-more");
const progressBar = document.getElementById("scroll-progress-bar");
const scrollToTopButton = document.getElementById("scroll-to-top");
const hero = document.getElementById("hero");

// Hero particles: dibuat lewat JS agar tidak perlu library tambahan.
function createHeroParticles() {
  if (!hero) return;

  const container = hero.querySelector(".hero-particles");
  if (!container || container.children.length) return;

  const particleCount = window.innerWidth < 768 ? 10 : 16;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    particle.className = "hero-particle";
    particle.style.setProperty("--x", `${Math.random() * 100}%`);
    particle.style.setProperty("--y", `${Math.random() * 100}%`);
    particle.style.setProperty("--size", `${Math.random() * 2.8 + 1.2}px`);
    particle.style.setProperty("--duration", `${Math.random() * 10 + 12}s`);
    particle.style.setProperty("--delay", `${Math.random() * -12}s`);
    particle.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 80}px`);
    particle.style.setProperty("--drift-y", `${(Math.random() - 0.5) * 70}px`);
    container.appendChild(particle);
  }
}

createHeroParticles();

// Animasi counter angka statistik di Hero
function animateHeroCounters() {
  const counters = document.querySelectorAll(".stat-counter");
  if (!counters.length) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  counters.forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    if (!target || prefersReduced) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  });
}

initKepengurusanDanArsip();
animateHeroCounters();

// Navbar / smooth scroll
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");

    if (!targetId || !targetId.startsWith("#")) {
      return;
    }

    const targetElement = document.querySelector(targetId);

    if (!targetElement) {
      return;
    }

    e.preventDefault();

    if (mobileMenu?.classList.contains("show")) {
      mobileMenu.classList.remove("show");
      if (menuToggle) {
        menuToggle.src = "./assets/img/menu.svg";
      }

      setTimeout(() => {
        if (mobileMenu) mobileMenu.style.display = "none";
      }, 300);
    }

    const headerOffset = header?.offsetHeight || 74;

    window.scrollTo({
      top: targetElement.offsetTop - headerOffset,
      behavior: "smooth",
    });
  });
});

// Scroll UI: progress bar, active navigation, navbar shadow, scroll-to-top.
let ticking = false;

function updateScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const viewportHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const maxScroll = Math.max(documentHeight - viewportHeight, 1);
  const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1) * 100;

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }

  if (scrollToTopButton) {
    const shouldShow = scrollTop > 420;
    scrollToTopButton.classList.toggle("show", shouldShow);
    scrollToTopButton.setAttribute("aria-hidden", String(!shouldShow));
  }

  if (header) {
    header.classList.toggle("is-scrolled", scrollTop > 16);
  }

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
      const id = section.getAttribute("id");

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });

  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  },
  { passive: true },
);

window.addEventListener("load", updateScrollUI);
window.addEventListener("resize", updateScrollUI);

// Scroll to top
scrollToTopButton?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Mobile menu
menuToggle?.addEventListener("click", (e) => {
  e.stopPropagation();

  if (!mobileMenu) return;

  if (mobileMenu.classList.contains("show")) {
    mobileMenu.classList.remove("show");
    setTimeout(() => {
      mobileMenu.style.display = "none";
    }, 300);
    menuToggle.src = "./assets/img/menu.svg";
  } else {
    mobileMenu.style.display = "flex";
    void mobileMenu.offsetWidth;
    mobileMenu.classList.add("show");
    menuToggle.src = "./assets/img/x.svg";
  }
});

document.addEventListener("click", (e) => {
  if (
    mobileMenu &&
    !e.target.closest(".nav-mobile") &&
    mobileMenu.classList.contains("show")
  ) {
    mobileMenu.classList.remove("show");
    setTimeout(() => {
      mobileMenu.style.display = "none";
    }, 300);
    if (menuToggle) menuToggle.src = "./assets/img/menu.svg";
  }
});

// Divisi Section
document.querySelectorAll(".read-more").forEach((button) => {
  button.addEventListener("click", function () {
    const card = this.closest(".card");
    if (!card) return;

    const shortText = card.querySelector(".short-text");
    const fullText = card.querySelector(".full-text");
    if (!shortText || !fullText) return;

    shortText.classList.toggle("hidden");
    fullText.classList.toggle("hidden");

    this.textContent = fullText.classList.contains("hidden")
      ? "Baca selengkapnya..."
      : "Tutup";
  });
});

// ==========================================================
// Kepengurusan Aktif (2026/2027), Arsip Periode, & DKR
// ==========================================================
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name) {
  const cleaned = String(name || "")
    .replace(/\d{4}\/\d{4}/g, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (!parts.length) return "RT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function renderCardHead(item, fallbackTag) {
  if (item.foto) {
    return `<img loading="lazy" decoding="async" src="${escapeHtml(item.foto)}" alt="${escapeHtml(item.nama)}">`;
  }
  const tag = fallbackTag || item.jabatan || "RTIK";
  const theme = item.divisi ? ` data-theme="${escapeHtml(item.divisi)}"` : "";
  return `
    <div class="avatar-fallback"${theme} aria-hidden="true">
      <div class="avatar-fallback-circle">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z"/>
        </svg>
        <span class="avatar-q-badge">?</span>
      </div>
      <span class="avatar-fallback-tag">${escapeHtml(tag)}</span>
      <span class="avatar-fallback-sub">Foto Segera Hadir</span>
    </div>
  `;
}

function renderMemberCard(item, extraAttrs = "") {
  const divisiAttr = item.divisi ? ` data-divisi="${escapeHtml(item.divisi)}"` : "";
  return `
    <div class="card"${divisiAttr}${extraAttrs}>
      <div class="card-head">${renderCardHead(item, item.jabatan)}</div>
      <div class="card-body">
        <div class="card-title">
          <h3>${escapeHtml(item.nama)}</h3>
          <span>${escapeHtml(item.jabatan)}</span>
        </div>
        <p>${escapeHtml(item.deskripsi)}</p>
      </div>
    </div>
  `;
}

function initKepengurusanDanArsip() {
  const data = window.RTIK_DATA;
  if (!data) return;

  // 1. Render Kepengurusan Inti Aktif (2026/2027)
  const intiContainer = document.getElementById("inti-aktif-list");
  if (intiContainer && Array.isArray(data.aktif?.inti)) {
    intiContainer.innerHTML = data.aktif.inti
      .map((item) => renderMemberCard(item))
      .join("");
  }

  // 2. Render Anggota Divisi Aktif (2026/2027)
  const anggotaContainer = document.getElementById("anggota-divisi-list");
  const filterContainer = document.getElementById("anggota-aktif-filters");
  if (anggotaContainer && Array.isArray(data.aktif?.anggota)) {
    anggotaContainer.innerHTML = data.aktif.anggota
      .map((item) => renderMemberCard(item))
      .join("");

    const allTab = filterContainer?.querySelector('[data-filter="all"]');
    if (allTab) {
      allTab.textContent = `Semua (${data.aktif.anggota.length})`;
    }

    const totalAktif =
      (data.aktif.inti?.length || 0) + data.aktif.anggota.length;
    const countEl = document.getElementById("aktif-pengurus-count");
    if (countEl && totalAktif > 0) {
      countEl.dataset.target = String(totalAktif);
      countEl.textContent = String(totalAktif);
    }

    const filterTabs = filterContainer?.querySelectorAll(".filter-tab") || [];
    const memberCards = anggotaContainer.querySelectorAll(".card");

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;
        filterTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");

        memberCards.forEach((card) => {
          const match = filter === "all" || card.dataset.divisi === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  // 3. Render Menu Pemilih Arsip Kepengurusan Sebelumnya
  const arsipTabsWrap = document.getElementById("arsip-periode-tabs");
  const arsipContent = document.getElementById("arsip-content");
  const arsipCloseBtn = document.getElementById("arsip-close-btn");
  let activeArsipPeriode = null;

  function closeArsip() {
    activeArsipPeriode = null;
    arsipTabsWrap
      ?.querySelectorAll(".arsip-tab")
      .forEach((btn) => btn.classList.remove("active"));
    arsipContent?.classList.add("is-hidden");
    arsipCloseBtn?.classList.add("is-hidden");
  }

  function renderArsipDetail(periodeObj) {
    if (!arsipContent) return;

    const intiHtml = periodeObj.inti?.length
      ? `<div class="card-list inti-grid">${periodeObj.inti
          .map((item) => renderMemberCard(item))
          .join("")}</div>`
      : `<div class="arsip-empty-box">Data Kepengurusan Inti periode ${escapeHtml(periodeObj.periode)} belum diinputkan.</div>`;

    const anggotaHtml = periodeObj.anggota?.length
      ? `<div class="card-list">${periodeObj.anggota
          .map((item) => renderMemberCard(item))
          .join("")}</div>`
      : `<div class="arsip-empty-box">Data Anggota Divisi periode ${escapeHtml(periodeObj.periode)} sedang dalam proses pendataan.</div>`;

    arsipContent.innerHTML = `
      <div class="arsip-meta-bar">
        <div class="arsip-meta-title">Kepengurusan Periode ${escapeHtml(periodeObj.periode)}</div>
        <span class="arsip-meta-note">${escapeHtml(periodeObj.catatan || `Periode ${periodeObj.periode}`)}</span>
      </div>
      <div class="arsip-group-label">
        <i class="fa-solid fa-user-tie text-blue-600"></i>
        <span>Kepengurusan Inti</span>
      </div>
      ${intiHtml}
      <div class="arsip-group-label">
        <i class="fa-solid fa-people-group text-blue-600"></i>
        <span>Anggota Divisi</span>
      </div>
      ${anggotaHtml}
    `;

    arsipContent.classList.remove("is-hidden");
    arsipCloseBtn?.classList.remove("is-hidden");
  }

  if (arsipTabsWrap && Array.isArray(data.arsip)) {
    arsipTabsWrap.innerHTML = data.arsip
      .map((item) => {
        const total = (item.inti?.length || 0) + (item.anggota?.length || 0);
        return `
          <button type="button" class="arsip-tab" data-periode="${escapeHtml(item.periode)}">
            <span>Periode ${escapeHtml(item.periode)}</span>
            <span class="arsip-tab-badge">${total}</span>
          </button>
        `;
      })
      .join("");

    arsipTabsWrap.querySelectorAll(".arsip-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const periode = btn.dataset.periode;
        if (activeArsipPeriode === periode) {
          closeArsip();
          return;
        }

        const found = data.arsip.find((p) => p.periode === periode);
        if (!found) return;

        activeArsipPeriode = periode;
        arsipTabsWrap
          .querySelectorAll(".arsip-tab")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderArsipDetail(found);
      });
    });

    arsipCloseBtn?.addEventListener("click", closeArsip);
  }

  // 4. Render Dewan Kehormatan (DKR)
  const dkrContainer = document.getElementById("dkr-list");
  if (dkrContainer && Array.isArray(data.dkr)) {
    dkrContainer.innerHTML = data.dkr
      .map(
        (item) => `
          <div class="card" data-year="${escapeHtml(item.tahun)}">
            <div class="card-head">${renderCardHead(item, item.tahun)}</div>
            <div class="card-body">
              <div class="card-title">
                <h3>${escapeHtml(item.nama)}</h3>
                <span>${escapeHtml(item.jabatan || "DKR")}</span>
              </div>
              <p>${escapeHtml(item.deskripsi)}</p>
            </div>
          </div>
        `,
      )
      .join("");
  }
}

// Kegiatan Section
const initialCardsToShow = 3;
let cardsVisible = initialCardsToShow;

kegiatanCards.forEach((card, index) => {
  card.style.display = index < cardsVisible ? "flex" : "none";
});

let isSeeMore = true;

seeMoreBtn?.addEventListener("click", () => {
  if (isSeeMore) {
    cardsVisible = kegiatanCards.length;
    seeMoreBtn.innerHTML =
      '<span>Tampilkan Lebih Sedikit</span><i class="fa-solid fa-chevron-up text-xs"></i>';
  } else {
    cardsVisible = initialCardsToShow;
    seeMoreBtn.innerHTML =
      '<span>Tampilkan Semua Kegiatan</span><i class="fa-solid fa-chevron-down text-xs"></i>';
  }
  isSeeMore = !isSeeMore;

  kegiatanCards.forEach((card, index) => {
    card.style.display = index < cardsVisible ? "flex" : "none";
  });

  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }
});

// FAQ
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;

    question.addEventListener("click", () => {
      faqItems.forEach((i) => {
        if (i !== item) i.classList.remove("active");
      });

      item.classList.toggle("active");
    });
  });
});

// Video Showcase Modal (Half-Screen Theater)
function initAboutVideoShowcase() {
  const modal = document.getElementById("rtik-video-modal");
  const modalVideo = document.getElementById("rtik-modal-video");
  const openTrigger = document.getElementById("rtik-video-open");
  const ctaTrigger = document.getElementById("rtik-video-cta");
  const closeBtn = document.getElementById("rtik-video-close");

  if (!modal || !modalVideo) return;

  function openVideoModal() {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("video-modal-open");
    modalVideo.currentTime = 0;
    modalVideo.play().catch(() => {});
  }

  function closeVideoModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("video-modal-open");
    modalVideo.pause();
  }

  openTrigger?.addEventListener("click", openVideoModal);
  ctaTrigger?.addEventListener("click", openVideoModal);
  closeBtn?.addEventListener("click", closeVideoModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeVideoModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      closeVideoModal();
    }
  });
}

initAboutVideoShowcase();

// Contact form -> WhatsApp
const contactForm = document.getElementById("contact-form");

contactForm?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = encodeURIComponent(
    document.getElementById("name")?.value.trim() || "",
  );
  const message = encodeURIComponent(
    document.getElementById("message")?.value.trim() || "",
  );
  const whatsappNumber = "6282285022787";

  const text = `*Nama:*%20${name}%0A*Pesan:*%20${message}`;
  const url = `https://wa.me/${whatsappNumber}?text=${text}`;

  window.open(url, "_blank");
  contactForm.reset();
});

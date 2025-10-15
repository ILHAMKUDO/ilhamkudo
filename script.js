// === DOM Elements ===
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll("#nav a");
const searchInput = document.getElementById("search-input");
const categoriesWrap = document.getElementById("categories");
const menuList = document.getElementById("menu-list");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");

// === Video Popup ===
const popup = document.getElementById("video-popup");
const iframe = document.getElementById("youtube-frame");
const closeBtn = document.querySelector(".close-btn");

// Fungsi buka video popup
function openVideo(videoId) {
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  popup.style.display = "flex";
  document.body.style.overflow = "hidden";
}

// Fungsi tutup popup
function closeVideo() {
  iframe.src = "";
  popup.style.display = "none";
  document.body.style.overflow = "auto";
}

// === Event Delegation untuk Semua Video ===
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-video]");
  if (target) {
    const videoId = target.getAttribute("data-video");
    openVideo(videoId);
  }
});

// Tombol close popup
if (closeBtn) {
  closeBtn.addEventListener("click", closeVideo);
}

// Tutup popup bila klik di luar video
popup?.addEventListener("click", (e) => {
  if (e.target === popup) {
    closeVideo();
  }
});

// === NAVIGATION MENU TOGGLE ===
menuToggle?.addEventListener("click", () => {
  nav.classList.toggle("active");
  menuToggle.classList.toggle("open");
});

// Tutup menu saat link diklik (mobile UX)
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuToggle.classList.remove("open");
  });
});

// === SCROLL ANIMATION WITH INTERSECTION OBSERVER ===
const fadeElements = document.querySelectorAll("[data-aos]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("aos-animate");
      } else {
        entry.target.classList.remove("aos-animate");
      }
    });
  },
  { threshold: 0.2 }
);

fadeElements.forEach((el) => observer.observe(el));

// === SEARCH BAR (jika aktifkan nanti) ===
// searchInput?.addEventListener("input", (e) => {
//   const value = e.target.value.toLowerCase();
//   // implementasi filter di sini kalau kamu mau
// });

// === CART MODAL (jika diaktifkan) ===
// cartBtn?.addEventListener("click", () => {
//   cartModal.classList.toggle("open");
// });

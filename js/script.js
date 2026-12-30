"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation();
  initializeCountdown();
  initializeSnowfall();
  initializeGallery();
  initializeChristmasWishes();
  initializeSharing();
  initializeBackToTop();
  initializeScrollEffects();
  document.getElementById("year").textContent = new Date().getFullYear();
});

function initializeNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];

  function closeMenu() {
    toggle.classList.remove("active");
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.classList.toggle("active", !isOpen);
    menu.classList.toggle("open", !isOpen);
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) closeMenu();
  });

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
    let current = "home";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
  }, { passive: true });
}

function initializeCountdown() {
  const targetDate = new Date("2026-12-25T00:00:00").getTime();
  let countdownTimer = null;
  const fields = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };
  const message = document.getElementById("countdown-message");

  function updateCountdown() {
    const distance = Math.max(0, targetDate - Date.now());
    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    fields.days.textContent = String(days).padStart(2, "0");
    fields.hours.textContent = String(hours).padStart(2, "0");
    fields.minutes.textContent = String(minutes).padStart(2, "0");
    fields.seconds.textContent = String(seconds).padStart(2, "0");

    if (distance <= 0) {
      message.textContent = "Merry Christmas 2026! May your day be filled with love and happiness.";
      if (countdownTimer !== null) clearInterval(countdownTimer);
    }
  }

  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);
}

function initializeSnowfall() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const container = document.getElementById("snowfall");
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 36; index += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = index % 4 === 0 ? "•" : "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = String(0.35 + Math.random() * 0.55);
    flake.style.fontSize = `${8 + Math.random() * 12}px`;
    flake.style.animationDuration = `${8 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.setProperty("--drift", `${-60 + Math.random() * 120}px`);
    fragment.appendChild(flake);
  }
  container.appendChild(fragment);
}

function initializeGallery() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const closeButton = document.querySelector(".lightbox-close");
  let lastFocusedElement = null;

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    lightboxImage.src = "";
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");
      lastFocusedElement = item;
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = image.alt;
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

function initializeChristmasWishes() {
  const wishes = [
    "May your Christmas be filled with love, peace, and happiness.",
    "Wishing you a wonderful Christmas and a prosperous New Year.",
    "May the magic of Christmas bring endless joy to your family.",
    "May your home be filled with warmth, laughter, and beautiful memories.",
    "May every twinkling light remind you of hope and all the blessings ahead.",
    "Sending you cheer, comfort, and a little extra Christmas sparkle.",
    "May kindness guide your holidays and stay with you throughout the year.",
    "Wishing you cozy moments and joyful celebrations all season long.",
    "May the spirit of Christmas turn ordinary moments into treasured memories.",
    "Here is to peace in your heart, joy in your home, and wonder in each day.",
    "May new beginnings arrive with the New Year and make your dreams grow.",
    "Sharing the warmth of the season and the hope of brighter tomorrows.",
    "May your holidays overflow with good food, great company, and gratitude.",
    "May the gift of friendship shine brightly in your life this Christmas."
  ];
  const wishText = document.getElementById("wish-text");
  const button = document.getElementById("new-wish");
  let previousWish = wishText.textContent;

  button.addEventListener("click", () => {
    let nextWish = previousWish;
    while (nextWish === previousWish) {
      nextWish = wishes[Math.floor(Math.random() * wishes.length)];
    }
    wishText.classList.add("changing");
    window.setTimeout(() => {
      wishText.textContent = nextWish;
      previousWish = nextWish;
      wishText.classList.remove("changing");
    }, 180);
  });
}

function initializeSharing() {
  const button = document.getElementById("share-wish");
  const status = document.getElementById("share-status");
  const wishText = document.getElementById("wish-text");

  button.addEventListener("click", async () => {
    const text = `${wishText.textContent} — Christmas Wonderland 2026`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Christmas Wish", text });
        status.textContent = "Your Christmas wish was shared!";
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        status.textContent = "Christmas wish copied to your clipboard.";
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
        status.textContent = "Christmas wish copied to your clipboard.";
      }
    } catch (error) {
      if (error.name !== "AbortError") status.textContent = "Sharing could not be completed. Please try again.";
    }
  });
}

function initializeBackToTop() {
  const button = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 480);
  }, { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function initializeScrollEffects() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

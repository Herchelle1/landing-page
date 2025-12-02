// src/script.js
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const yearEl = document.getElementById('year');

  menuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });

  yearEl.textContent = new Date().getFullYear();
});

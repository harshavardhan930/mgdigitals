function normalizeImageUrl(value) {
    if (!value) return '';

    const trimmed = String(value).trim();

    const googleDriveMatch = trimmed.match(/(?:\/d\/|[?&]id=)([a-zA-Z0-9_-]+)/);

    if (googleDriveMatch) {
        return `https://drive.google.com/thumbnail?id=${googleDriveMatch[1]}&sz=w1000`;
    }

    return trimmed;
}

function normalizeProductMedia(product = {}) {
  return {
    ...product,
    images: (product.images || []).map((image) => normalizeImageUrl(image)).filter(Boolean),
    videos: (product.videos || []).map((video) => String(video).trim()).filter(Boolean)
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    const closeNav = () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // close after choosing a link, tapping outside, pressing Esc, or resizing to desktop
    mainNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });
    document.addEventListener('click', (event) => {
      if (!mainNav.contains(event.target) && !navToggle.contains(event.target)) closeNav();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
    window.matchMedia('(min-width: 981px)').addEventListener('change', closeNav);
  }

  const dotMenuToggle = document.querySelector('.dot-menu-toggle');
  const dotMenu = document.querySelector('.dot-menu');

  if (dotMenuToggle && dotMenu) {
    dotMenuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = !dotMenu.classList.contains('hidden');
      dotMenu.classList.toggle('hidden');
      dotMenuToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    document.addEventListener('click', (event) => {
      if (!dotMenu.contains(event.target) && !dotMenuToggle.contains(event.target)) {
        dotMenu.classList.add('hidden');
        dotMenuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const yearNode = document.getElementById('current-year');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  const homeSearchForm = document.getElementById('home-search-form');
  if (homeSearchForm) {
    homeSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const searchInput = document.getElementById('home-search-input');
      const value = searchInput ? searchInput.value.trim() : '';
      if (value) {
        window.location.href = `./products.html?search=${encodeURIComponent(value)}`;
      } else {
        window.location.href = './products.html';
      }
    });
  }

  const compactSearchForm = document.getElementById('home-compact-search');
  if (compactSearchForm) {
    compactSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const searchInput = document.getElementById('home-search-field');
      const value = searchInput ? searchInput.value.trim() : '';
      if (value) {
        window.location.href = `./products.html?search=${encodeURIComponent(value)}`;
      } else {
        window.location.href = './products.html';
      }
    });
  }
});

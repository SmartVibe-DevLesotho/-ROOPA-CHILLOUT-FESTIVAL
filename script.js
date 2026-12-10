const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.focus();
    }
  });
}

// Countdown to the approximate 10:00 AM start on 26 December 2026 in Lesotho (UTC+02:00).
const festivalDate = new Date('2026-12-26T10:00:00+02:00').getTime();
const countdown = document.querySelector('.countdown');
const countdownFields = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds')
};
function updateCountdown() {
  const remaining = festivalDate - Date.now();
  if (remaining <= 0) {
    Object.values(countdownFields).forEach(field => { if (field) field.textContent = '00'; });
    if (countdown) countdown.setAttribute('aria-label', 'The festival date has arrived or has passed');
    return;
  }
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };
  for (const [key, value] of Object.entries(values)) {
    if (countdownFields[key]) countdownFields[key].textContent = String(value).padStart(2, '0');
  }
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Native share where supported, with a clipboard fallback.
const shareButton = document.getElementById('share-event');
if (shareButton) {
  shareButton.addEventListener('click', async () => {
    const shareData = {
      title: 'Roopa Chillout Festival 2026',
      text: 'Join us on 26 December 2026 at Roopa, Makhunoane, Butha-Buthe. Green & White theme. M30 ticket. Cooler box free.',
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        shareButton.textContent = 'EVENT LINK COPIED ✓';
      } else {
        window.prompt('Copy this festival link:', shareData.url);
      }
    } catch (error) {
      if (error && error.name !== 'AbortError') shareButton.textContent = 'PLEASE USE YOUR BROWSER SHARE MENU';
    }
  });
}

// Accessible image lightbox for the official venue gallery.
const lightbox = document.getElementById('image-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeLightbox = document.querySelector('.lightbox-close');
if (lightbox && lightboxImage && lightboxCaption && closeLightbox) {
  document.querySelectorAll('.gallery figure, .history-gallery figure').forEach(figure => {
    const image = figure.querySelector('img');
    const caption = figure.querySelector('figcaption');
    if (!image) return;
    figure.tabIndex = 0;
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', `View photograph: ${caption ? caption.textContent : image.alt}`);
    const openImage = () => {
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = caption ? caption.textContent : image.alt;
      lightbox.showModal();
    };
    figure.addEventListener('click', openImage);
    figure.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openImage();
      }
    });
  });
  closeLightbox.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => { lightboxImage.src = ''; });
}

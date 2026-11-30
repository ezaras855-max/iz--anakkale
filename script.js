// Mobil navigasyon
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Blog kategori filtresi
const filterButtons = document.querySelectorAll('.filter');
const articleCards = document.querySelectorAll('.article-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.filter;
  articleCards.forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.category !== selected;
  });
}));

// Galeri lightbox: ESC ve kapatma düğmesi desteklenir.
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
};
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
  const image = item.querySelector('img');
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = image.alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  lightbox.querySelector('button').focus();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

// Form sunucuya veri göndermez; ziyaretçinin e-posta uygulamasında taslak açar.
document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const recipient = 'iletisim@ornek.com'; // Yayına almadan önce kendi e-posta adresinle değiştir.
  const subject = encodeURIComponent(`[İZ Web Sitesi] ${data.get('subject')}`);
  const body = encodeURIComponent(`Ad Soyad: ${data.get('name')}\nE-posta: ${data.get('email')}\n\n${data.get('message')}`);
  document.getElementById('form-note').textContent = 'E-posta taslağı açılıyor. Alıcı adresini script.js dosyasından değiştirebilirsin.';
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
document.getElementById('year').textContent = new Date().getFullYear();

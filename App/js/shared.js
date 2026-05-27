/* =============================================
   SOS DIGITAL — shared.js
   Navbar scroll, mobile menu, scroll reveal
============================================= */

// ---- Active nav link ----
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();

// ---- Navbar scroll ----
window.addEventListener('scroll', () => {
  document.getElementById('navbar')
    .classList.toggle('scrolled', window.scrollY > 24);
});

// ---- Mobile menu ----
window.toggleMenu = function () {
  document.getElementById('mobile-menu').classList.toggle('open');
};

// ---- Scroll reveal ----
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);

function updateMap() {

  const city =
    document.getElementById('mapCity').value.trim();

  if (!city) {
    alert('Digite sua cidade.');
    return;
  }

  // Busca mais precisa
  const query = encodeURIComponent(
    'delegacia da polícia civil em ' + city + ', Brasil'
  );

  document.getElementById('mapFrame').src =
    `https://maps.google.com/maps?q=${query}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

}

// ENTER para buscar
document
  .getElementById('mapCity')
  .addEventListener('keydown', e => {

    if (e.key === 'Enter') {
      updateMap();
    }

});

// Localização automática
function useLocation() {

  if (!navigator.geolocation) {
    alert('Geolocalização não suportada.');
    return;
  }

  navigator.geolocation.getCurrentPosition(position => {

    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    document.getElementById('mapFrame').src =
      `https://maps.google.com/maps?q=delegacia+da+policia+civil&ll=${lat},${lng}&z=14&output=embed`;

  }, () => {

    alert('Não foi possível acessar sua localização.');

  });

}

// Carregar mapa inicial
window.onload = () => {

  document.getElementById('mapCity').value = 'Maceió, AL';

  updateMap();

};

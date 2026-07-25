/* Behavior shared by every page: footer year, header scroll shadow, mobile menu,
   and the scroll-reveal observer. Loaded at the end of <body>, before any
   page-specific script. */

document.getElementById('footer-year').textContent = `© ${new Date().getFullYear()} Hedemark Law, P.C.`;

const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 12) header.classList.add('shadow-sm');
  else header.classList.remove('shadow-sm');
});

const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuOpenIcon = document.getElementById('menu-icon-open');
const menuCloseIcon = document.getElementById('menu-icon-close');
menuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  menuOpenIcon.classList.toggle('hidden');
  menuCloseIcon.classList.toggle('hidden');
  menuBtn.setAttribute('aria-expanded', String(isHidden));
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.add('hidden');
  menuOpenIcon.classList.remove('hidden');
  menuCloseIcon.classList.add('hidden');
}));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* Exposed so pages that inject markup after load (e.g. blog.html pagination)
   can register the new .reveal elements. */
window.revealObserver = io;

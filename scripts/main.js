// Sidebar toggle for mobile
const sidebar = document.querySelector('.sidebar');
const sidebarToggle = document.querySelector('[data-sidebar-toggle]');
const sidebarOverlay = document.querySelector('[data-sidebar-overlay]');

const closeSidebar = () => {
  document.body.classList.remove('sidebar-open');
  sidebarToggle?.setAttribute('aria-expanded', 'false');
};

if (sidebar && sidebarToggle){
  sidebarToggle.addEventListener('click', () => {
    const open = !document.body.classList.contains('sidebar-open');
    document.body.classList.toggle('sidebar-open', open);
    sidebarToggle.setAttribute('aria-expanded', String(open));
  });
}

sidebarOverlay?.addEventListener('click', closeSidebar);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSidebar();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      closeSidebar();
    }
  });
});

// Slider setup (works for all elements with data-slider)
const sliders = document.querySelectorAll('[data-slider]');

const initSlider = (slider) => {
  const track = slider.querySelector('.slider-track');
  const slides = Array.from(slider.querySelectorAll('.slide'));
  if (!track || !slides.length) return;

  const prevBtn = slider.querySelector('[data-prev]');
  const nextBtn = slider.querySelector('[data-next]');
  const dotsWrap = slider.querySelector('.slider-dots');
  let index = 0;

  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsWrap?.querySelectorAll('button').forEach((dot, i) => {
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  };

  // Build dots
  if (dotsWrap){
    dotsWrap.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      dot.addEventListener('click', () => { index = i; update(); });
      dotsWrap.appendChild(dot);
    });
  }

  prevBtn?.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    update();
  });

  nextBtn?.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    update();
  });

  update();
};

sliders.forEach(initSlider);

// Current year in footer
const y = document.querySelector('#year');
if (y) y.textContent = String(new Date().getFullYear());

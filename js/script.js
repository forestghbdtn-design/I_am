const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// фильтр
const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work');

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;

    works.forEach(w => {
      const cat = w.dataset.category;
      if (f === 'all' || cat === f) w.classList.remove('hidden');
      else w.classList.add('hidden');
    });
  });
});

// появление при скролле
const reveals = document.querySelectorAll('.sec-head, .work, .srv, .contact-box');
reveals.forEach(el => el.classList.add('reveal'));

const revealOnScroll = () => {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 60) {
      el.classList.add('active');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

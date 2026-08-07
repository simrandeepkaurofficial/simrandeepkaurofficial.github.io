const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const workspace = document.querySelector('.workspace');
if (workspace && window.matchMedia('(pointer:fine)').matches) {
  workspace.addEventListener('mousemove', e => {
    const r = workspace.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    workspace.style.transform = `perspective(1000px) rotateY(${x * 2.2}deg) rotateX(${-y * 1.6}deg) translateY(-2px)`;
  });
  workspace.addEventListener('mouseleave', () => {
    workspace.style.transform = 'perspective(1000px) rotateY(-1deg) rotateX(.5deg)';
  });
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll('.hero-copy,.hero-product,.trust-strip>div,.section-heading,.product-card,.promise-art,.promise-copy,.delivery-top,.area-list span,.poster-frame,.poster-copy,.contact-section>*');
revealTargets.forEach((element, index) => {
  element.classList.add('reveal');
  if (element.matches('.area-list span')) element.style.transitionDelay = `${(index % 5) * 55}ms`;
});
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}

document.querySelectorAll('.campaign-section,.campaign-image,.campaign-copy').forEach(el=>el.classList.add('reveal'));
const heroVideo=document.querySelector('.hero-video-layer video');
if(heroVideo){
  heroVideo.muted=true;
  heroVideo.loop=true;
  heroVideo.playsInline=true;
  heroVideo.addEventListener('error',()=>heroVideo.classList.add('video-unavailable'));
  const play=heroVideo.play();
  if(play&&play.catch)play.catch(()=>{});
}

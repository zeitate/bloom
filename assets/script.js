// Simple product gallery: swap main image on hover/click of thumbnails
document.addEventListener('DOMContentLoaded', () => {
  const main = document.getElementById('mainImage');
  const thumbs = document.querySelectorAll('[data-thumb]');
  thumbs.forEach(t => {
    t.addEventListener('mouseenter', () => swap(t));
    t.addEventListener('click', (e) => { e.preventDefault(); swap(t) });
  });
  function swap(t){
    thumbs.forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    const src = t.getAttribute('data-thumb');
    if(main){ main.src = src; }
  }

  // Card hover gallery swap handled via CSS (img-main/img-alt)
});

// Small entrance animation for the demo cards.
document.querySelectorAll('.card').forEach((card, index) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(12px)';
  setTimeout(() => {
    card.style.transition = 'opacity .5s ease, transform .5s ease, border-color .2s';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, 180 + index * 120);
});

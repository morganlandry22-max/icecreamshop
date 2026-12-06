function flipFlavorCard(card) {
  const isFlipped = card.classList.toggle('is-flipped');
  const flavorName = card.dataset.flavor;

  card.setAttribute('aria-pressed', isFlipped);
  card.setAttribute('aria-label', `${isFlipped ? 'Show image of' : 'Show description for'} ${flavorName}`);
  card.querySelector('.flavor-front').setAttribute('aria-hidden', isFlipped);
  card.querySelector('.flavor-back').setAttribute('aria-hidden', !isFlipped);
}

function initializeTestimonialCarousel() {
  const carousel = document.querySelector('.testimonial-carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.testimonial-track');
  const cards = Array.from(carousel.querySelectorAll('.testimonial-card'));
  const previousButton = carousel.querySelector('.testimonial-previous');
  const nextButton = carousel.querySelector('.testimonial-next');
  const position = carousel.querySelector('.testimonial-position');
  if (!track || cards.length === 0 || !previousButton || !nextButton || !position) return;

  let firstVisible = 0;

  function updateCarousel() {
    const configuredVisible = Number.parseInt(getComputedStyle(carousel).getPropertyValue('--testimonial-visible'), 10);
    const visibleCount = Math.min(configuredVisible || 1, cards.length);
    const lastFirstVisible = Math.max(0, cards.length - visibleCount);
    firstVisible = Math.min(firstVisible, lastFirstVisible);

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.style.transform = `translateX(-${firstVisible * (cardWidth + gap)}px)`;

    previousButton.disabled = firstVisible === 0;
    nextButton.disabled = firstVisible === lastFirstVisible;
    position.textContent = `Showing ${firstVisible + 1}-${Math.min(firstVisible + visibleCount, cards.length)} of ${cards.length}`;
  }

  previousButton.addEventListener('click', () => {
    firstVisible = Math.max(0, firstVisible - 1);
    updateCarousel();
  });

  nextButton.addEventListener('click', () => {
    const configuredVisible = Number.parseInt(getComputedStyle(carousel).getPropertyValue('--testimonial-visible'), 10);
    const visibleCount = Math.min(configuredVisible || 1, cards.length);
    firstVisible = Math.min(firstVisible + 1, cards.length - visibleCount);
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}

initializeTestimonialCarousel();
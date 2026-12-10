(() => {
  const carousel = document.querySelector('[data-home-carousel]');

  if (!carousel) return;

  const stage = carousel.querySelector('[data-carousel-stage]');
  const slides = [...carousel.querySelectorAll('[data-carousel-slide]')];
  const previousButton = carousel.querySelector('[data-carousel-previous]');
  const nextButton = carousel.querySelector('[data-carousel-next]');
  const status = carousel.querySelector('.home-carousel-status');

  if (!stage || !slides.length || !previousButton || !nextButton || !status) {
    throw new Error('The latest posts carousel is missing required elements.');
  }

  let activeIndex = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
  let pointerStartX = null;
  let suppressClickUntil = 0;

  const updateSlides = () => {
    slides.forEach((slide, index) => {
      let offset = index - activeIndex;

      if (offset > slides.length / 2) offset -= slides.length;
      if (offset < -slides.length / 2) offset += slides.length;

      const distance = Math.abs(offset);
      const active = distance === 0;

      slide.classList.toggle('is-active', active);
      slide.classList.toggle('is-adjacent', distance === 1);
      slide.classList.toggle('is-distant', distance === 2);
      slide.classList.toggle('is-hidden', distance > 2);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
      slide.style.setProperty(
        '--slide-x',
        offset === 0 ? '0%' : `${Math.sign(offset) * (distance === 1 ? 88 : 132)}%`
      );
      slide.style.setProperty('--slide-scale', '1');
      slide.style.setProperty('--slide-blur', active ? '0px' : distance === 1 ? '1px' : '2.5px');
    });

    const activeTitle = slides[activeIndex].querySelector('.card-title')?.textContent.trim();
    status.textContent = `Post ${activeIndex + 1} of ${slides.length}: ${activeTitle}`;
  };

  const showRelativeSlide = direction => {
    activeIndex = (activeIndex + direction + slides.length) % slides.length;
    updateSlides();
  };

  previousButton.addEventListener('click', () => showRelativeSlide(-1));
  nextButton.addEventListener('click', () => showRelativeSlide(1));

  stage.addEventListener('keydown', event => {
    if (event.target.closest('a, button, input, textarea, select')) return;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showRelativeSlide(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStartX = event.clientX;
  });

  stage.addEventListener('pointerup', event => {
    if (pointerStartX === null) return;

    const delta = event.clientX - pointerStartX;
    pointerStartX = null;

    if (Math.abs(delta) < 48) return;

    showRelativeSlide(delta < 0 ? 1 : -1);
    suppressClickUntil = performance.now() + 400;
  });

  stage.addEventListener('pointercancel', () => {
    pointerStartX = null;
  });

  stage.addEventListener('click', event => {
    if (performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickUntil = 0;
    }
  }, true);

  updateSlides();
})();

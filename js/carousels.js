document.addEventListener('DOMContentLoaded', () => {
  if (typeof Flickity === 'undefined') {
    console.warn('Flickity no está cargado todavía. Verifica el script en el HTML.');
    return;
  }

  // 1. Hero Fullscreen Carousel
  const heroEl = document.querySelector('.hero-carousel');
  if (heroEl) {
    new Flickity(heroEl, {
      cellAlign: 'left',
      contain: true,
      wrapAround: true,
      autoPlay: 7000,
      pauseAutoPlayOnHover: true,
      prevNextButtons: true,
      pageDots: true,
      adaptiveHeight: false
    });
  }

  // 2. Carruseles de Episodios (múltiples filas en la Home)
  document.querySelectorAll('.carousel-videos').forEach((carousel) => {
    const cellCount = carousel.querySelectorAll('.carousel-cell').length;
    new Flickity(carousel, {
      cellAlign: 'left',
      contain: true,
      wrapAround: cellCount > 4,
      groupCells: false,
      prevNextButtons: true,
      pageDots: false,
      imagesLoaded: true
    });
  });

  // 3. Carrusel de Guías Prácticas
  document.querySelectorAll('.carousel-guides').forEach((carousel) => {
    const cellCount = carousel.querySelectorAll('.carousel-cell').length;
    new Flickity(carousel, {
      cellAlign: 'left',
      contain: true,
      wrapAround: cellCount > 4,
      prevNextButtons: true,
      pageDots: false,
      imagesLoaded: true
    });
  });
});
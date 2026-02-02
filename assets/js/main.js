const applySmoothScroll = () => {
  const buttons = document.querySelectorAll('[data-scroll]');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-scroll');
      const section = document.getElementById(targetId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
};

const setupFaq = () => {
  const items = Array.from(document.querySelectorAll('.faq__item'));
  items.forEach((item) => {
    item.addEventListener('click', () => {
      const panel = item.nextElementSibling;
      if (!panel || !panel.classList.contains('faq__panel')) {
        return;
      }

      const isExpanded = item.getAttribute('aria-expanded') === 'true';
      items.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const otherPanel = other.nextElementSibling;
        if (otherPanel && otherPanel.classList.contains('faq__panel')) {
          otherPanel.style.display = 'none';
        }
      });

      item.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      panel.style.display = isExpanded ? 'none' : 'block';
    });
  });
};

const setupReveal = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll('.reveal');
  elements.forEach((element) => {
    const delay = element.getAttribute('data-delay');
    if (delay) {
      element.style.setProperty('--delay', `${delay}ms`);
    }
  });

  if (prefersReducedMotion) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach((element) => observer.observe(element));
};

const setupCarousel = () => {
  const carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach((carousel) => {
    const track = carousel.querySelector('[data-carousel-track]');
    const prev = carousel.querySelector('[data-carousel-prev]');
    const next = carousel.querySelector('[data-carousel-next]');
    const dotsWrap = carousel.parentElement?.querySelector('[data-carousel-dots]');
    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.carousel__dot')) : [];

    if (!track || !prev || !next) {
      return;
    }

    const scrollByCard = (direction) => {
      const card = track.querySelector('.carousel__card');
      const gap = parseFloat(getComputedStyle(track).columnGap || 0);
      const cardWidth = card ? card.getBoundingClientRect().width : 260;
      track.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' });
    };

    prev.addEventListener('click', () => scrollByCard(-1));
    next.addEventListener('click', () => scrollByCard(1));

    const cards = Array.from(track.querySelectorAll('.carousel__card'));
    const setActiveDot = (index) => {
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === index);
      });
    };

    if (dots.length) {
      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          const target = cards[index];
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
          }
        });
      });

      const updateDots = () => {
        const trackLeft = track.getBoundingClientRect().left;
        let closestIndex = 0;
        let closestDistance = Infinity;
        cards.forEach((card, index) => {
          const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });
        setActiveDot(closestIndex);
      };

      track.addEventListener('scroll', () => {
        window.requestAnimationFrame(updateDots);
      });

      updateDots();
    }
  });
};

const setupSwipeDots = () => {
  const tracks = document.querySelectorAll('[data-swipe-track]');
  tracks.forEach((track) => {
    const key = track.getAttribute('data-swipe-track');
    if (!key) {
      return;
    }
    const dotsWrap = document.querySelector(`[data-swipe-dots="${key}"]`);
    if (!dotsWrap) {
      return;
    }
    const dots = Array.from(dotsWrap.querySelectorAll('.swipe-dot'));
    const cards = Array.from(track.children).filter((child) => child.nodeType === Node.ELEMENT_NODE);

    const setActiveDot = (index) => {
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === index);
      });
    };

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        const target = cards[index];
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        }
      });
    });

    const updateDots = () => {
      const trackLeft = track.getBoundingClientRect().left;
      let closestIndex = 0;
      let closestDistance = Infinity;
      cards.forEach((card, index) => {
        const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      setActiveDot(closestIndex);
    };

    track.addEventListener('scroll', () => {
      window.requestAnimationFrame(updateDots);
    });

    updateDots();
  });
};

const setupTypewriter = () => {
  const element = document.getElementById('typewriter-text');
  if (!element) {
    return;
  }
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const text = element.getAttribute('data-text');
  if (!text) {
    return;
  }

  if (prefersReducedMotion) {
    element.textContent = text.replace(/(^"|"$)/g, '');
    return;
  }

  let index = 0;
  element.textContent = '';

  const typeWriter = () => {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index += 1;
      setTimeout(typeWriter, 18);
    } else {
      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      element.appendChild(cursor);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          typeWriter();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(element);
};

const setupServicesAccordion = () => {
  const accordions = document.querySelectorAll('[data-accordion]');
  accordions.forEach((accordion) => {
    const items = Array.from(accordion.querySelectorAll('.accordion-item'));
    if (!items.length) {
      return;
    }

    const updateItem = (item) => {
      const content = item.querySelector('.accordion-content');
      if (!content) {
        return;
      }
      if (item.classList.contains('active')) {
        content.style.maxHeight = `${content.scrollHeight}px`;
      } else {
        content.style.maxHeight = '0px';
      }
    };

    items.forEach((item) => {
      const header = item.querySelector('.accordion-header');
      if (!header) {
        return;
      }

      updateItem(item);

      header.addEventListener('click', () => {
        item.classList.toggle('active');
        updateItem(item);
      });
    });

    window.addEventListener('resize', () => {
      items.forEach((item) => {
        updateItem(item);
      });
    });
  });
};

const setYear = () => {
  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  applySmoothScroll();
  setupFaq();
  setupReveal();
  setupCarousel();
  setupSwipeDots();
  setupTypewriter();
  setupServicesAccordion();
  setYear();
});

const renderExtra = (extra) => {
  if (!extra) {
    return '';
  }

  if (extra.type === 'tags') {
    return `
      <ul class="extra-tags" aria-label="Slide tags">
        ${extra.items.map((item) => `<li class="tag-pill">${item}</li>`).join('')}
      </ul>
    `;
  }

  if (extra.type === 'checklist') {
    return `
      <ul class="extra-checklist" aria-label="Slide checklist">
        ${extra.items
          .map(
            (item) => `
              <li class="checklist-item">
                <span class="checkmark" aria-hidden="true"></span>
                <span>${item}</span>
              </li>
            `,
          )
          .join('')}
      </ul>
    `;
  }

  if (extra.type === 'twocol') {
    return `
      <div class="extra-grid">
        ${extra.cols
          .map(
            (col) => `
              <section class="extra-column">
                <h3 class="column-label">${col.label}</h3>
                <ul class="column-list">
                  ${col.items.map((item) => `<li>${item}</li>`).join('')}
                </ul>
              </section>
            `,
          )
          .join('')}
      </div>
    `;
  }

  return '';
};

const buildTitleLine = (meta) => {
  const title = meta.gameTitle || meta.title;

  if (!meta.dmName) {
    return title;
  }

  return `${title} · ${meta.dmName}`;
};

export const mountPresentation = (root, { content, copy }) => {
  const slides = content.slides ?? [];

  if (slides.length === 0) {
    root.innerHTML = `
      <main class="presentation-shell">
        <section class="presentation-empty container">
          <p class="slide-tag">${content.meta.title}</p>
          <h1 class="slide-title">${content.meta.description}</h1>
        </section>
      </main>
    `;
    return;
  }

  let activeIndex = 0;

  const render = () => {
    const slide = slides[activeIndex];

    root.innerHTML = `
      <main class="presentation-shell">
        <div class="container presentation-layout">
          <header class="presentation-topbar">
            <p class="presentation-titleline">${buildTitleLine(content.meta)}</p>
            <ol class="progress-pips" aria-label="Slide progress">
              ${slides
                .map(
                  (_, index) => `
                    <li class="progress-pip${index <= activeIndex ? ' is-active' : ''}"></li>
                  `,
                )
                .join('')}
            </ol>
          </header>

          <section class="slide-card" aria-live="polite">
            <p class="slide-tag">${slide.tag}</p>
            <h1 class="slide-title">${slide.title}</h1>
            <div class="slide-body">
              ${slide.body.map((paragraph) => `<p>${paragraph}</p>`).join('')}
            </div>
            ${renderExtra(slide.extra)}
          </section>

          <footer class="presentation-nav">
            <button class="button nav-button" data-action="prev" ${activeIndex === 0 ? 'disabled' : ''}>
              ${copy.previousLabel}
            </button>
            <p class="slide-counter">${copy.slideCounter(activeIndex + 1, slides.length)}</p>
            <button class="button nav-button" data-action="next" ${activeIndex === slides.length - 1 ? 'disabled' : ''}>
              ${activeIndex === slides.length - 1 ? copy.doneLabel : copy.nextLabel}
            </button>
          </footer>
        </div>
      </main>
    `;

    root.querySelector('[data-action="prev"]')?.addEventListener('click', () => {
      if (activeIndex > 0) {
        activeIndex -= 1;
        render();
      }
    });

    root.querySelector('[data-action="next"]')?.addEventListener('click', () => {
      if (activeIndex < slides.length - 1) {
        activeIndex += 1;
        render();
      }
    });
  };

  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' && activeIndex < slides.length - 1) {
      activeIndex += 1;
      render();
    }

    if (event.key === 'ArrowLeft' && activeIndex > 0) {
      activeIndex -= 1;
      render();
    }
  });

  render();
};

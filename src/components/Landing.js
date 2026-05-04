const buildMetadataRows = (meta, copy) => {
  const rows = [
    { label: copy.dmLabel, value: meta.dmName },
    { label: copy.dateLabel, value: meta.date },
    { label: copy.timeLabel, value: meta.time },
  ];

  return rows
    .filter((row) => row.value)
    .map(
      (row) => `
        <div class="meta-row">
          <span class="meta-label">${row.label}</span>
          <span class="meta-value">${row.value}</span>
        </div>
      `,
    )
    .join('');
};

export const renderLanding = (root, { content, copy, presentationHref }) => {
  const { meta } = content;

  root.innerHTML = `
    <main class="landing-page">
      <section class="hero">
        ${
          meta.heroImageUrl
            ? `<img class="hero-image" src="${meta.heroImageUrl}" alt="${meta.gameTitle}" />`
            : ''
        }
        <div class="hero-overlay"></div>
        <div class="hero-copy container">
          <h1 class="hero-title">${meta.gameTitle || meta.title}</h1>
          <p class="hero-system">${meta.gameSystem}</p>
        </div>
      </section>

      <section class="container landing-content">
        <div class="metadata-list">
          ${buildMetadataRows(meta, copy)}
        </div>

        <a class="button button-primary landing-cta" href="${presentationHref}">
          ${copy.startLabel}
        </a>
      </section>
    </main>
  `;
};

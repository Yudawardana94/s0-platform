import { applyDocumentConfig, content, copy } from '../config.js';
import { mountPresentation } from '../components/Presentation.js';
import '../styles/main.css';
import '../styles/presentation.css';

applyDocumentConfig(`${content.meta.gameTitle || content.meta.title} — ${content.meta.title}`);

mountPresentation(document.querySelector('#app'), {
  content,
  copy,
});

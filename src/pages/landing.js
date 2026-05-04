import { applyDocumentConfig, config, content, copy } from '../config.js';
import { renderLanding } from '../components/Landing.js';
import '../styles/main.css';
import '../styles/landing.css';

applyDocumentConfig(content.meta.gameTitle || content.meta.title);

renderLanding(document.querySelector('#app'), {
  content,
  copy,
  presentationHref: config.presentationHref,
});

import './calma.js';
import { entra } from './viva.js';
entra('.j-w', '0px 0px -18% 0px');
for (const b of document.querySelectorAll('.j-bar .data')) { const v = () => b.parentElement.classList.toggle('tem', /\d/.test(b.textContent)); new MutationObserver(v).observe(b, { childList: true, characterData: true, subtree: true }); v(); }

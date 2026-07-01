import { creamComposition, lotionComposition } from './data/compositions';
import { generateCompositionHtml } from './generators/composition';

const app = document.getElementById('app')!;

const variants = [
  { label: 'Cream', data: creamComposition },
  { label: 'Lotion', data: lotionComposition },
];

app.innerHTML = `
  <header class="header">
    <h1>Content-as-Data Generators</h1>
    <p>Typed SKU data → HTML strings. Switch variant to see output.</p>
    <div class="tabs" role="tablist">
      ${variants.map((v, i) => `<button class="tab${i === 0 ? ' tab--active' : ''}" data-index="${i}" role="tab">${v.label}</button>`).join('')}
    </div>
  </header>
  <main id="preview"></main>
  <aside class="code-panel">
    <h3>Generated HTML</h3>
    <pre id="code"></pre>
  </aside>
`;

const preview = document.getElementById('preview')!;
const code = document.getElementById('code')!;

function render(index: number) {
  const html = generateCompositionHtml(variants[index].data);
  preview.innerHTML = html;
  code.textContent = html.trim();
}

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('tab--active'));
    tab.classList.add('tab--active');
    render(Number(tab.getAttribute('data-index')));
  });
});

render(0);

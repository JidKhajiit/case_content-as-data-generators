import type { CompositionData } from '../types';

function markerSvg(color: string): string {
  const code = color.replace('#', '');
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Ccircle cx='5' cy='5' r='4' fill='%23${code}'/%3E%3C/svg%3E")`;
}

export function generateCompositionHtml(data: CompositionData): string {
  const cards = data.components
    .map((c) => {
      const sizeClass = c.size ? ` comp--${c.size}` : '';
      const effects = c.effects.map((e) => `<li>${e}</li>`).join('');
      return `
        <article class="comp-card${sizeClass}" style="--bg:${c.backgroundColor};--marker:${markerSvg(c.markerColor)}">
          <h3>${c.title}</h3>
          <p>${c.description}</p>
          <ul class="comp-effects">${effects}</ul>
        </article>`;
    })
    .join('');

  return `
    <section class="composition" data-product="${data.productType}">
      <h2>${data.title}</h2>
      <div class="comp-grid">${cards}</div>
      <p class="inci"><small>INCI: ${data.inciComposition}</small></p>
    </section>`;
}

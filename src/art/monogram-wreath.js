// Opening monogram, cut from the J&B monogram animation: the floral wreath
// (peacocks, elephant, umbrella, domes) blooms open from the bottom, the
// letters are written one after another (J, B, then &), and a gold shimmer
// runs across them. All layers are transparent images of the same size
// (877 × 668), stacked on top of each other.

export function monogramWreath({ art, title }) {
  const layer = (src, cls) => `<img class="${cls}" src="${src}" alt="" decoding="async" draggable="false">`;
  return /* html */ `
<div class="op-mono2" style="aspect-ratio:877 / 668" role="img" aria-label="${title}">
  ${layer(art.wreath, 'mono-wreath')}
  ${layer(art.first, 'ml ml1')}
  ${layer(art.second, 'ml ml3')}
  ${layer(art.amp, 'ml ml2')}
  ${art.letters ? `<span class="ml-shine" style="-webkit-mask-image:url('${art.letters}');mask-image:url('${art.letters}')"></span>` : ''}
</div>`;
}

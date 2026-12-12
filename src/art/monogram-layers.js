// Opening monogram, cut from the gold J&B monogram animation. Three
// transparent layers of the same size (999 × 948), stacked:
//   ring    the gold double ring with its top and bottom finials (drawn in a sweep)
//   letters the interlaced gold JB (written in, then a gold shimmer)
//   scene   peacocks, elephant, umbrella, domes, side leaves and butterflies (bloom up from the bottom)

export const MONO_SIZE = [999, 948];
export const RING_CENTRE = ['50.15%', '50.42%']; // the ring's centre within the layers

export function monogramLayers({ art, title }) {
  const layer = (src, cls) => (src ? `<img class="${cls}" src="${src}" alt="" decoding="async" draggable="false">` : '');
  return /* html */ `
<div class="op-mono4" style="aspect-ratio:${MONO_SIZE[0]} / ${MONO_SIZE[1]};--rx:${RING_CENTRE[0]};--ry:${RING_CENTRE[1]}" role="img" aria-label="${title}">
  ${layer(art.ring, 'mg4-ring')}
  ${layer(art.scene, 'mg4-scene')}
  ${layer(art.letters, 'mg4-letters')}
  ${art.letters ? `<span class="mg4-shine" style="-webkit-mask-image:url('${art.letters}');mask-image:url('${art.letters}')"></span>` : ''}
</div>`;
}

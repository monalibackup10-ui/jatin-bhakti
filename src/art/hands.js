// Opening: Shiv's and Parvati's hands, cut from the reaching-hands artwork.
// Three transparent layers of the same size (736 × 640), so they line up
// exactly as in the painting: his hand (with shawl, rudraksha mala and
// trishul charm), her hand (mehendi, jasmine bangles, red dupatta) and the
// jasmine petals drifting between them.
// CSS slides his in from the left and hers from the right until they almost
// touch, then the petals float down.

export const SCENE = [736, 640];

export function handsMarkup({ groom, bride, petals, alt }) {
  const img = (src, cls) => (src ? `<img class="hand ${cls}" src="${src}" alt="" decoding="async" draggable="false">` : '');
  return `
<div class="hands-stage" style="aspect-ratio:${SCENE[0]} / ${SCENE[1]}" role="img" aria-label="${alt}">
  ${img(groom, 'hand-him')}
  ${img(bride, 'hand-her')}
  ${img(petals, 'hand-petals')}
</div>`;
}

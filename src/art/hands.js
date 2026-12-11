// Opening: the two hands, cut out of the reference animation (see
// public/images/hand-groom.webp and hand-bride.webp).
//
// All positions are measured in the reference frame: a scene 358 px wide and
// 290 px tall, so the hands keep exactly the composition of the video.
// - The groom's image is his pose just before they touch; in the joined pose
//   he turns 14.25° and shifts slightly (HIM_FINAL).
// - The bride's image is her joined pose; just before they touch she sits
//   higher and turned 14.3° the other way (HER_APART).
// CSS animates between: off-screen → a breath apart → joined.

const SCENE_W = 358;
const SCENE_H = 290;
const SCENE_TOP = 180; // the scene's top edge in the original frame

const HIM = { x: 12.33, y: 229.67, w: 179.33 };
const HER = { x: 135.33, y: 309.0, w: 222.0 };
const HIM_FINAL = { tx: -5.82, ty: -3.59, deg: -14.25 };
const HER_APART = { tx: 34.58, ty: -76.22, deg: 14.3 };

const pct = (n, of) => `${((n / of) * 100).toFixed(3)}%`;
const cq = (n) => `${((n / SCENE_W) * 100).toFixed(3)}cqw`; // scene px → container units

export function handsMarkup({ groom, bride, alt }) {
  const place = (h) => `left:${pct(h.x, SCENE_W)};top:${pct(h.y - SCENE_TOP, SCENE_H)};width:${pct(h.w, SCENE_W)}`;
  return `
<div class="hands-stage" style="aspect-ratio:${SCENE_W} / ${SCENE_H}" role="img" aria-label="${alt}">
  <img class="hand hand-him" src="${groom}" alt="" decoding="async" draggable="false"
       style="${place(HIM)};--fx:${cq(HIM_FINAL.tx)};--fy:${cq(HIM_FINAL.ty)};--fr:${HIM_FINAL.deg}deg">
  <img class="hand hand-her" src="${bride}" alt="" decoding="async" draggable="false"
       style="${place(HER)};--ax:${cq(HER_APART.tx)};--ay:${cq(HER_APART.ty)};--ar:${HER_APART.deg}deg">
</div>`;
}

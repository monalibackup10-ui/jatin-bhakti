// The illustrated Maharashtrian bride & groom.
// ONE source drawing, reused everywhere (hero, opening, family, closing, gallery)
// so the couple always looks identical.
import { wedding } from '../config/wedding.config.js';

const r2 = (n) => Math.round(n * 100) / 100;

/** Points along a quadratic Bézier. */
function quad(p0, p1, p2, n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0];
    const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];
    out.push([x, y]);
  }
  return out;
}

const dots = (pts, r, fill, extra = '') =>
  pts.map(([x, y]) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${fill}" ${extra}/>`).join('');

/** Mundavalya: pearl string across the forehead with strands down both sides. */
function mundavalya(cx, y, halfW, drop) {
  const across = quad([cx - halfW, y + 4], [cx, y - 4], [cx + halfW, y + 4], 13);
  const left = quad([cx - halfW, y + 4], [cx - halfW - 4, y + drop / 2], [cx - halfW + 1, y + drop], 9);
  const right = quad([cx + halfW, y + 4], [cx + halfW + 4, y + drop / 2], [cx + halfW - 1, y + drop], 9);
  const left2 = quad([cx - halfW + 3, y + 5], [cx - halfW + 1, y + drop / 2], [cx - halfW + 5, y + drop - 4], 8);
  const right2 = quad([cx + halfW - 3, y + 5], [cx + halfW - 1, y + drop / 2], [cx + halfW - 5, y + drop - 4], 8);
  return `<g class="mundavalya" stroke="#b8a98a" stroke-width=".3">
    ${dots(across, 1.9, '#fffdf6')}${dots(left, 1.7, '#fffdf6')}${dots(right, 1.7, '#fffdf6')}
    ${dots(left2, 1.4, '#f7efdc')}${dots(right2, 1.4, '#f7efdc')}
    <circle cx="${cx - halfW + 1}" cy="${y + drop + 3}" r="2.4" fill="url(#g-gold)" stroke="none"/>
    <circle cx="${cx + halfW - 1}" cy="${y + drop + 3}" r="2.4" fill="url(#g-gold)" stroke="none"/>
  </g>`;
}

/** Bangles: alternating green glass and gold rings on a wrist. */
function bangles(x, y, angle, count = 7) {
  let s = '';
  for (let i = 0; i < count; i++) {
    const gold = i === 0 || i === count - 1 || i === Math.floor(count / 2);
    s += `<ellipse cx="${r2(x)}" cy="${r2(y + i * 2.6)}" rx="8.4" ry="2.6" fill="none" stroke="${gold ? 'url(#g-gold)' : '#2f8a4c'}" stroke-width="${gold ? 1.7 : 2}"/>`;
    if (!gold) s += `<ellipse cx="${r2(x - 2)}" cy="${r2(y + i * 2.6 - 0.6)}" rx="3" ry=".6" fill="#9fe0b0" opacity=".7"/>`;
  }
  return `<g transform="rotate(${angle} ${x} ${y})">${s}</g>`;
}

function groom() {
  const beads = quad([115, 170], [135, 268], [156, 170], 24);
  return /* svg */ `
  <g class="groom">
    <!-- pheta tail (shemla) behind -->
    <path d="M110 96 C 96 120, 104 150, 92 182 C 88 196, 96 206, 100 196 C 108 168, 116 132, 118 104Z" fill="url(#g-pheta)" opacity=".95"/>
    <path d="M104 150 l-6 30" stroke="#d9b36a" stroke-width="2" opacity=".8"/>

    <!-- legs: churidar -->
    <path d="M110 380 L106 498 L128 498 L134 386Z" fill="url(#g-ivory)" stroke="#d8c6a2" stroke-width=".8"/>
    <path d="M140 386 L144 498 L166 498 L162 380Z" fill="url(#g-ivory)" stroke="#d8c6a2" stroke-width=".8"/>
    <g stroke="#dccaa6" stroke-width=".8" fill="none">
      <path d="M108 470 q 9 4 19 0 M108 478 q 9 4 19 0 M107 486 q 9 4 20 0"/>
      <path d="M145 470 q 9 4 19 0 M145 478 q 9 4 19 0 M146 486 q 9 4 20 0"/>
    </g>
    <!-- mojari -->
    <path d="M104 496 h26 c 2 8 -4 12 -14 12 c -8 0 -18 -2 -22 -6 c 2 -4 6 -6 10 -6Z" fill="url(#g-gold)"/>
    <path d="M142 496 h26 c 4 0 8 2 10 6 c -4 4 -14 6 -22 6 c -10 0 -16 -4 -14 -12Z" fill="url(#g-gold)"/>

    <!-- sherwani -->
    <path d="M100 166 C 112 158, 158 158, 170 166 L184 206 L176 262 L190 392 L80 392 L94 262 L86 206Z" fill="url(#g-ivory)" stroke="#d6c29b" stroke-width="1"/>
    <path d="M80 392 L190 392 L188 380 L82 380Z" fill="url(#g-gold)" opacity=".9"/>
    <path d="M84 376 L186 376" stroke="#c9a45c" stroke-width=".8" stroke-dasharray="2 3"/>
    <!-- side folds -->
    <path d="M110 270 C 106 320, 104 350, 100 378 M162 270 C 166 320, 170 350, 172 378" stroke="#e2d2b2" stroke-width="1.4" fill="none"/>
    <!-- placket + buttons -->
    <path d="M135 166 L135 380" stroke="#c9a45c" stroke-width="1.6"/>
    ${[190, 210, 230, 250, 270].map((y) => `<circle cx="135" cy="${y}" r="2.6" fill="url(#g-gold)"/>`).join('')}
    <!-- brocade motifs -->
    <g fill="#d9bf86" opacity=".55">
      ${[[112, 300], [158, 300], [104, 340], [166, 340], [120, 360], [150, 360]].map(([x, y]) => `<path d="M${x} ${y - 4} l3 4 -3 4 -3 -4Z"/>`).join('')}
    </g>

    <!-- shela (stole) draped diagonally -->
    <path d="M166 166 C 150 200, 120 236, 98 262 L 92 250 C 112 226, 140 196, 156 164Z" fill="url(#g-shela)" opacity=".9"/>
    <path d="M98 262 L 92 250 L 88 300 L 98 302Z" fill="url(#g-shela)" opacity=".85"/>
    <path d="M88 296 L 98 298" stroke="url(#g-gold)" stroke-width="3"/>

    <!-- arms -->
    <path d="M100 168 C 88 178, 84 230, 84 292 L 98 294 C 100 240, 102 200, 106 184Z" fill="url(#g-ivory)" stroke="#d6c29b" stroke-width="1"/>
    <path d="M84 286 L 98 288" stroke="url(#g-gold)" stroke-width="3"/>
    <ellipse cx="91" cy="300" rx="7.5" ry="9" fill="url(#g-skin)"/>
    <path d="M170 168 C 184 182, 192 230, 196 284 L 182 288 C 178 238, 172 204, 164 186Z" fill="url(#g-ivory)" stroke="#d6c29b" stroke-width="1"/>
    <path d="M182 282 L 196 280" stroke="url(#g-gold)" stroke-width="3"/>

    <!-- neck & collar -->
    <path d="M128 140 L128 162 L142 162 L142 140Z" fill="url(#g-skin)"/>
    <path d="M122 160 C 128 166, 142 166, 148 160 L148 168 C 142 174, 128 174, 122 168Z" fill="url(#g-ivory)" stroke="#c9a45c" stroke-width="1"/>

    <!-- rudraksha mala -->
    <g>${dots(beads, 3, '#7a4428', 'stroke="#4e2a18" stroke-width=".6"')}</g>
    <circle cx="135.5" cy="222" r="4.2" fill="#8a4c2a" stroke="url(#g-gold)" stroke-width="1.2"/>
    <path d="M135.5 226 l-2 8 h4Z" fill="#c9a45c"/>

    <!-- head -->
    <ellipse cx="111" cy="122" rx="4" ry="7" fill="#c98c66"/>
    <ellipse cx="159" cy="122" rx="4" ry="7" fill="#c98c66"/>
    <ellipse cx="135" cy="122" rx="23" ry="27" fill="url(#g-skin)"/>
    <path d="M113 108 C 112 118, 113 124, 115 128 L 117 110Z M157 108 C 158 118, 157 124, 155 128 L 153 110Z" fill="#2a1a15"/>
    <!-- face -->
    <path d="M122 117 q 5 -3 10 0 M138 117 q 5 -3 10 0" stroke="#2a1a15" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M123 123 q 4 3 8 0 M139 123 q 4 3 8 0" stroke="#3a2520" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M135 124 q -2 8 1 10" stroke="#a86e4e" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M126 138 C 130 134, 134 136, 135 137 C 136 136, 140 134, 144 138 C 140 137, 136 139, 135 139 C 134 139, 130 137, 126 138Z" fill="#2a1a15"/>
    <path d="M129 142 q 6 4 12 0" stroke="#8f4a3e" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="124" cy="131" rx="4" ry="2.5" fill="#e08f80" opacity=".35"/>
    <ellipse cx="146" cy="131" rx="4" ry="2.5" fill="#e08f80" opacity=".35"/>
    <path d="M135 104 v6" stroke="#c0392b" stroke-width="2.2" stroke-linecap="round"/>

    <!-- pheta (turban) -->
    <path d="M108 110 C 102 86, 114 66, 135 64 C 158 64, 170 84, 163 110 C 150 102, 122 102, 108 110Z" fill="url(#g-pheta)"/>
    <g fill="none" stroke="#f2c98e" stroke-width="1.6" opacity=".9">
      <path d="M110 100 C 124 84, 150 80, 164 96"/>
      <path d="M109 90 C 124 74, 150 72, 162 84"/>
      <path d="M114 78 C 126 68, 146 66, 156 72"/>
    </g>
    <path d="M108 110 C 122 102, 150 102, 163 110" stroke="url(#g-gold)" stroke-width="3" fill="none"/>
    <!-- turra (fan crest) -->
    <path d="M152 70 C 150 56, 158 46, 168 44 C 166 54, 164 62, 158 72Z" fill="url(#g-pheta)" stroke="url(#g-gold)" stroke-width="1.4"/>
    <circle cx="154" cy="78" r="3.4" fill="url(#g-gold)"/>
    <circle cx="154" cy="78" r="1.4" fill="#c98b8f"/>

    ${mundavalya(135, 106, 24, 40)}
  </g>`;
}

function bride() {
  const thushi = quad([253, 170], [265, 180], [277, 170], 11);
  const saaj = quad([249, 176], [265, 236], [281, 176], 15);
  const gajra = quad([281, 108], [300, 112], [298, 136], 9);
  return /* svg */ `
  <g class="bride">
    <!-- pallu flowing behind (right) -->
    <path d="M286 186 C 306 220, 312 300, 318 400 L 298 404 C 296 320, 290 240, 278 196Z" fill="url(#g-saree-dark)"/>
    <path d="M318 400 L 298 404 L 297 392 L 316 388Z" fill="url(#g-gold)"/>

    <!-- hair bun + gajra (behind head) -->
    <ellipse cx="289" cy="122" rx="15" ry="16" fill="url(#g-hair)"/>
    ${dots(gajra, 3.1, '#fffdf6', 'stroke="#e6dcc6" stroke-width=".6"')}

    <!-- nauvari lower drape -->
    <path d="M240 250 L 290 250 L 306 500 L 224 500Z" fill="url(#g-saree)"/>
    <!-- kashta pleats (centre) -->
    <path d="M258 252 L 250 500 L 272 500 L 270 252Z" fill="url(#g-saree-dark)" opacity=".85"/>
    <g stroke="#e9b8b8" stroke-width=".9" opacity=".6"><path d="M256 300 L252 500 M262 300 L 260 500 M268 300 L 268 500"/></g>
    <!-- gold borders -->
    <path d="M224 500 L 306 500 L 305 486 L 225 486Z" fill="url(#g-gold)"/>
    <path d="M226 482 L 304 482" stroke="#f1dda0" stroke-width="1" stroke-dasharray="3 2"/>
    <path d="M259 256 C 256 330, 252 420, 250 486" stroke="url(#g-gold)" stroke-width="2.2" fill="none"/>
    <path d="M270 256 C 271 330, 272 420, 272 486" stroke="#e8c98a" stroke-width="1" fill="none" opacity=".8"/>
    <!-- paithani motifs -->
    <g fill="#f0cf86" opacity=".75">
      ${[[236, 320], [292, 320], [232, 380], [296, 380], [236, 440], [292, 440], [282, 280], [244, 280]].map(([x, y]) => `<path d="M${x} ${y - 5} c 3 3, 3 7, 0 10 c -3 -3, -3 -7, 0 -10Z"/><circle cx="${x}" cy="${y + 8}" r="1.2"/>`).join('')}
    </g>
    <!-- feet -->
    <ellipse cx="252" cy="506" rx="11" ry="4.5" fill="url(#g-skin)"/>
    <ellipse cx="280" cy="506" rx="11" ry="4.5" fill="url(#g-skin)"/>
    <path d="M242 503 h20 M270 503 h20" stroke="url(#g-gold)" stroke-width="1.6"/>

    <!-- torso: sage blouse with midriff covered by pallu -->
    <path d="M244 178 C 252 172, 278 172, 286 178 L 292 222 L 288 252 L 242 252 L 238 222Z" fill="url(#g-sage)"/>
    <path d="M246 176 C 256 186, 274 186, 284 176" stroke="url(#g-gold)" stroke-width="2.4" fill="none"/>
    <!-- pallu across the torso over left shoulder -->
    <path d="M238 232 C 254 222, 272 204, 288 176 L 294 190 C 282 214, 266 238, 244 256 L 238 254Z" fill="url(#g-saree)"/>
    <path d="M288 176 L 294 190" stroke="url(#g-gold)" stroke-width="3"/>
    <path d="M240 236 C 256 226, 272 208, 288 182" stroke="url(#g-gold)" stroke-width="1.6" fill="none"/>
    <!-- waist band -->
    <path d="M240 248 L 290 248 L 290 256 L 240 256Z" fill="url(#g-gold)"/>
    <circle cx="265" cy="252" r="3" fill="#c98b8f"/>

    <!-- arms -->
    <!-- left (towards groom) -->
    <path d="M244 180 C 234 186, 230 204, 230 224 L 242 226 C 242 210, 244 196, 248 188Z" fill="url(#g-sage)"/>
    <path d="M230 222 L 242 224" stroke="url(#g-gold)" stroke-width="2.4"/>
    <path d="M231 224 C 226 250, 216 272, 208 288 L 218 294 C 226 278, 238 254, 242 226Z" fill="url(#g-skin)"/>
    ${bangles(214, 278, 30, 7)}
    <!-- right -->
    <path d="M286 180 C 296 186, 300 204, 300 224 L 288 226 C 288 210, 286 196, 282 188Z" fill="url(#g-sage)"/>
    <path d="M288 224 L 300 222" stroke="url(#g-gold)" stroke-width="2.4"/>
    <path d="M289 226 C 292 250, 296 272, 298 290 L 308 288 C 306 268, 302 248, 299 224Z" fill="url(#g-skin)"/>
    ${bangles(303, 270, -6, 7)}
    <ellipse cx="303" cy="296" rx="6.5" ry="8" fill="url(#g-skin)"/>
    <path d="M300 300 q 3 4 7 0" stroke="#a86e4e" stroke-width=".8" fill="none"/>

    <!-- neck -->
    <path d="M259 156 L 259 176 L 271 176 L 271 156Z" fill="url(#g-skin)"/>
    <!-- saaj (long necklace) -->
    <path d="M249 176 Q 265 236 281 176" stroke="url(#g-gold)" stroke-width="1.6" fill="none"/>
    ${dots(saaj.slice(1, -1), 2.1, 'url(#g-gold)')}
    <path d="M265 204 l-5 7 5 8 5 -8Z" fill="url(#g-gold)"/><circle cx="265" cy="211" r="2" fill="#2f8a4c"/>
    <!-- thushi (choker) -->
    ${dots(thushi, 2.4, 'url(#g-gold)', 'stroke="#8d6a2e" stroke-width=".4"')}

    <!-- face -->
    <ellipse cx="265" cy="136" rx="21" ry="25" fill="url(#g-skin)"/>
    <!-- hair (centre parted, framing face) -->
    <path d="M243 138 C 240 112, 252 98, 265 98 C 280 98, 292 112, 287 138 C 284 124, 278 114, 265 112 C 252 114, 246 124, 243 138Z" fill="url(#g-hair)"/>
    <path d="M265 99 L 265 112" stroke="#c0392b" stroke-width="1.4"/>
    <!-- eyes, brows -->
    <path d="M252 128 q 5 -3 9 0 M269 128 q 5 -3 9 0" stroke="#2a1a15" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M252 134 q 4.5 3 9 0 M269 134 q 4.5 3 9 0" stroke="#2a1a15" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M251 134 l-2 -1.5 M279 134 l2 -1.5" stroke="#2a1a15" stroke-width="1"/>
    <!-- chandrakor (crescent bindi) -->
    <path d="M261 120 a 4.5 4.5 0 0 0 8 0 a 4 3.4 0 0 1 -8 0Z" fill="#b0262f"/>
    <circle cx="265" cy="116" r="1" fill="#fffdf6"/>
    <!-- nose, lips, blush -->
    <path d="M265 136 q -2 6 1 8" stroke="#a86e4e" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M259 150 q 6 4 12 0 q -6 1.6 -12 0Z" fill="#b5485a"/>
    <ellipse cx="254" cy="144" rx="4" ry="2.4" fill="#e08f80" opacity=".4"/>
    <ellipse cx="276" cy="144" rx="4" ry="2.4" fill="#e08f80" opacity=".4"/>
    <!-- nath (Maharashtrian pearl nose ring) -->
    <g>
      <path d="M268 143 C 275 144, 276 151, 271 154 C 268 156, 264 155, 263 151" fill="none" stroke="url(#g-gold)" stroke-width="1"/>
      ${dots(quad([268, 143], [278, 149], [264, 154], 7), 1.2, '#fffdf6', 'stroke="#c8b88f" stroke-width=".3"')}
      <circle cx="271" cy="149.5" r="1.4" fill="#c2185b"/>
      <circle cx="269" cy="152.5" r="1" fill="#2f8a4c"/>
    </g>
    <!-- earrings (bugadi + jhumka) -->
    <circle cx="245" cy="140" r="2" fill="url(#g-gold)"/><path d="M242 146 h6 l-3 7Z" fill="url(#g-gold)"/>
    <circle cx="285" cy="140" r="2" fill="url(#g-gold)"/><path d="M282 146 h6 l-3 7Z" fill="url(#g-gold)"/>

    ${mundavalya(265, 112, 22, 42)}
  </g>`;
}

/** Clasped hands — drawn last so they sit in front of both sleeves. */
function hands() {
  return /* svg */ `
  <g class="hands">
    <ellipse cx="199" cy="296" rx="8" ry="8.5" fill="url(#g-skin)"/>
    <ellipse cx="208" cy="293" rx="7.5" ry="8" fill="#cf9470"/>
    <path d="M202 290 q 4 4 2 10" stroke="#a86e4e" stroke-width=".8" fill="none"/>
    <circle cx="206" cy="290" r="1.4" fill="#b0262f" opacity=".7"/>
  </g>`;
}

/** Watercolour wash behind the couple. */
function wash(variant) {
  const palettes = {
    hero: ['#f3e2c6', '#e9c9c3', '#cfdcc0'],
    family: ['#f1e3cc', '#dfe6d2', '#efcfcc'],
    closing: ['#f6e8cf', '#e6c7c2', '#d7e1c8'],
    opening: ['#f6ead2', '#ecd3cd', '#dbe4cd'],
  };
  const [a, b, c] = palettes[variant] || palettes.hero;
  return `<g filter="url(#wc-wash)" opacity=".85">
    <ellipse cx="200" cy="300" rx="170" ry="210" fill="${a}"/>
    <ellipse cx="120" cy="230" rx="90" ry="120" fill="${b}" opacity=".7"/>
    <ellipse cx="290" cy="360" rx="100" ry="120" fill="${c}" opacity=".7"/>
  </g>
  <ellipse cx="200" cy="512" rx="140" ry="12" fill="#b99a6a" opacity=".18"/>`;
}

/**
 * @param {object} [o]
 * @param {'hero'|'family'|'closing'|'opening'} [o.variant]
 * @param {boolean} [o.background=true]
 */
export function coupleSVG({ variant = 'hero', background = true, className = 'couple' } = {}) {
  const { bride: b, groom: g } = wedding.couple;
  return /* svg */ `
<svg class="${className}" viewBox="0 0 400 540" role="img"
  aria-label="Watercolour illustration of ${b.firstName} in a Maharashtrian bridal nauvari saree with green bangles, nath and mundavalya, and ${g.firstName} in an ivory sherwani, pheta and rudraksha mala, holding hands">
  ${background ? wash(variant) : ''}
  <g filter="url(#wc-edge)">
    ${groom()}
    ${bride()}
    ${hands()}
  </g>
</svg>`;
}

// Gold initials for the opening: a cusped arch draws itself, then the
// couple's initials are traced in gold, filled, and catch a moving shine.
// A crescent moon and tripundra (three lines with a red bindu) crown them.

export function initialsSVG({ first, second, date, title }) {
  // cusped (Mughal) arch, drawn as one continuous line from bottom-left
  const arch =
    'M44 312 V178 C44 158 56 144 74 140 C76 118 92 104 112 104 C116 82 136 70 156 72 C166 56 184 48 194 40 L200 30 L206 40 C216 48 234 56 244 72 C264 70 284 82 288 104 C308 104 324 118 326 140 C344 144 356 158 356 178 V312 H44 Z';
  const inner =
    'M58 300 V184 C58 168 68 158 84 154 C86 134 100 120 120 120 C124 100 142 88 162 90 C172 76 188 66 200 56 C212 66 228 76 238 90 C258 88 276 100 280 120 C300 120 314 134 316 154 C332 158 342 168 342 184 V300 H58 Z';
  return /* svg */ `
<svg class="initials" viewBox="0 0 400 330" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="g-metal" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="270">
      <stop offset="0" stop-color="#fff2bd"/><stop offset=".22" stop-color="#e9bd55"/>
      <stop offset=".48" stop-color="#a06c16"/><stop offset=".6" stop-color="#cf9f3a"/>
      <stop offset=".82" stop-color="#f7dc84"/><stop offset="1" stop-color="#a5741c"/>
    </linearGradient>
    <linearGradient id="g-metal-line" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f4d77e"/><stop offset=".5" stop-color="#b8862c"/><stop offset="1" stop-color="#f0cf72"/>
    </linearGradient>
    <linearGradient id="g-shine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="g-panel" cx=".5" cy=".58" r=".62">
      <stop offset="0" stop-color="#fffdf7"/><stop offset=".55" stop-color="#fdf3dc"/><stop offset="1" stop-color="#f1d9a6"/>
    </radialGradient>
    <clipPath id="ini-clip" text-anchor="middle">
      <text x="126" y="272" text-anchor="middle" class="ini-glyph" font-size="132">${first}</text>
      <text x="201" y="258" text-anchor="middle" class="ini-amp" font-size="66">&amp;</text>
      <text x="276" y="272" text-anchor="middle" class="ini-glyph" font-size="132">${second}</text>
    </clipPath>
    <clipPath id="ini-panel-clip"><path d="${inner}"/></clipPath>
    <filter id="ini-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>

  <path class="ini-panel" d="${arch}" fill="url(#g-panel)"/>
  <g clip-path="url(#ini-panel-clip)">${(() => {
    let m = '';
    for (let i = 0; i < 16; i++) m += `<ellipse cx="200" cy="164" rx="11" ry="34" transform="rotate(${i * 22.5} 200 226)"/>`;
    for (let i = 0; i < 24; i++) m += `<circle cx="200" cy="124" r="3" transform="rotate(${i * 15} 200 226)"/>`;
    return `<g class="ini-mandala" fill="none" stroke="#c9a04a" stroke-width="1.1">${m}<circle cx="200" cy="226" r="28"/><circle cx="200" cy="226" r="96"/><circle cx="200" cy="226" r="108" stroke-dasharray="2 5"/></g>`;
  })()}</g>
  <g class="ini-arch" fill="none" stroke="url(#g-metal-line)" stroke-linecap="round">
    <path d="${arch}" stroke-width="3" pathLength="1"/>
    <path d="${inner}" stroke-width="1.2" opacity=".7" pathLength="1"/>
    <path d="M200 30 C 194 22, 196 14, 200 6 C 204 14, 206 22, 200 30Z" fill="url(#g-metal-line)" stroke="none" class="ini-finial"/>
  </g>

  <g class="ini-crown" filter="url(#ini-glow)">
    <path d="M186 96 A 16 16 0 1 0 214 96 A 13 13 0 1 1 186 96Z" fill="url(#g-metal-line)" transform="translate(0 -12)"/>
    <g stroke="url(#g-metal-line)" stroke-width="3" stroke-linecap="round">
      <path d="M166 112 H234"/><path d="M162 120 H238"/><path d="M166 128 H234"/>
    </g>
    <path d="M200 116 C 205 124, 206 130, 200 134 C 194 130, 195 124, 200 116Z" fill="#d6262f"/>
  </g>

  <g class="ini-letters" text-anchor="middle">
    <text x="126" y="272" class="ini-glyph ini-l1" font-size="132">${first}</text>
    <text x="201" y="258" class="ini-amp ini-l2" font-size="66">&amp;</text>
    <text x="276" y="272" class="ini-glyph ini-l3" font-size="132">${second}</text>
    <g clip-path="url(#ini-clip)"><rect class="ini-shine" x="-120" y="140" width="90" height="180" fill="url(#g-shine)" transform="skewX(-18)"/></g>
  </g>

  ${date ? `<text x="200" y="320" text-anchor="middle" class="ini-date">${date}</text>` : ''}
</svg>`;
}

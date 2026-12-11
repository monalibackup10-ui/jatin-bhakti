// Opening illustration: his hand (rudraksha mala, ivory sherwani cuff) and
// her hand (green & gold bangles, mehndi, saree border) that slide in and join.
// Each hand is its own <g> so CSS can animate them separately.

const r2 = (n) => Math.round(n * 100) / 100;

function rudraksha() {
  // Two loops wrapped around the wrist + a hanging strand with a tassel.
  let s = '';
  for (let loop = 0; loop < 2; loop++) {
    const cx = 150 + loop * 16;
    for (let i = 0; i < 9; i++) {
      const t = (i / 8) * Math.PI; // front half of the loop only
      const x = cx + Math.cos(t) * 5;
      const y = 150 + (1 - Math.cos(t)) * 0 + Math.sin(t - Math.PI / 2) * 0 + (i / 8) * 62 - 2;
      s += `<circle cx="${r2(x + Math.sin(t) * 4)}" cy="${r2(y)}" r="5.2" fill="url(#g-rud)" stroke="#4e2a18" stroke-width=".7"/>`;
    }
  }
  // hanging strand
  for (let i = 0; i < 7; i++) {
    const y = 214 + i * 9.5;
    const x = 160 + Math.sin(i * 0.55) * 4;
    s += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${i === 6 ? 6.5 : 4.6}" fill="url(#g-rud)" stroke="#4e2a18" stroke-width=".7"/>`;
  }
  s += `<path d="M156 282 h8 l3 4 h-14Z" fill="url(#g-gold)"/>`;
  s += `<path d="M155 286 C 150 300, 152 312, 154 318 M158 286 C 157 300, 158 314, 160 320 M162 286 C 164 300, 166 312, 166 318 M165 286 C 170 298, 172 308, 172 314" stroke="#b5532f" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  return `<g class="mala">${s}</g>`;
}

function bangles() {
  // Side view of a stack of bangles around her forearm.
  let s = '';
  const xs = [392, 400, 408, 416, 424, 432, 440, 448, 456, 464];
  xs.forEach((x, i) => {
    const gold = i % 3 === 0;
    const ry = 32 - Math.abs(i - 4.5) * 0.4;
    s += `<ellipse cx="${x}" cy="182" rx="4.4" ry="${r2(ry)}" fill="none" stroke="${gold ? 'url(#g-gold)' : '#1f8a4c'}" stroke-width="${gold ? 4 : 4.6}"/>`;
    if (!gold) s += `<path d="M${x - 2} 158 q -2 10 0 20" stroke="#a9e8bf" stroke-width="1.2" fill="none" opacity=".8"/>`;
    else s += `<g fill="#c0392b">${[160, 176, 192, 206].map((y) => `<circle cx="${x}" cy="${y}" r="1.1"/>`).join('')}</g>`;
  });
  return `<g class="bangles">${s}</g>`;
}

function mehndiUnused() {
  return `<g class="mehndi" fill="none" stroke="#9c3d1c" stroke-width="1.1" opacity=".75" stroke-linecap="round">
    <circle cx="336" cy="186" r="9"/><circle cx="336" cy="186" r="4"/>
    ${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<path d="M${r2(336 + Math.cos(a) * 10)} ${r2(186 + Math.sin(a) * 10)} l${r2(Math.cos(a) * 4)} ${r2(Math.sin(a) * 4)}"/>`; }).join('')}
    <path d="M356 172 c 6 4, 8 12, 4 20 M364 170 c 6 6, 6 16, 2 24"/>
    <path d="M318 176 q -6 6 -10 4 M316 196 q -6 -2 -10 2"/>
    <g fill="#9c3d1c" stroke="none">${[[370, 182], [372, 192], [368, 200], [350, 204], [344, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3"/>`).join('')}</g>
  </g>`;
}

export function handsSVG({ groomSkin = 'natural' } = {}) {
  // 'blue' draws his hand in the deep-blue tone of a Shiva-style illustration
  // (to match a hero artwork like that); 'natural' is a warm skin tone.
  const blue = groomSkin === 'blue';
  const him = blue
    ? { top: '#8ea8ec', bot: '#5b74c6', line: '#41539c', thumb: '#7590da', vein: '#3a4a8c' }
    : { top: '#d9a27c', bot: '#b97b55', line: '#a96d4a', thumb: '#c9875f', vein: '#9c6040' };
  return /* svg */ `
<svg class="hands-art" viewBox="0 0 600 340" role="img" aria-label="Illustration of the groom's hand with a rudraksha mala and the bride's hand with green bangles and mehndi, joined together">
  <defs>
    <radialGradient id="g-rud" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#c2703f"/><stop offset=".6" stop-color="#8a3f1f"/><stop offset="1" stop-color="#5a2812"/></radialGradient>
    <linearGradient id="g-hskin-him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${him.top}"/><stop offset="1" stop-color="${him.bot}"/></linearGradient>
    <linearGradient id="g-hskin-her" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2ad88"/><stop offset="1" stop-color="#c68a63"/></linearGradient>
    <linearGradient id="g-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0475a"/><stop offset="1" stop-color="#9b2238"/></linearGradient>
  </defs>

  <!-- HER hand (slides in from the right, sits underneath) -->
  <g class="hand hand-her" filter="url(#wc-edge)">
    <!-- saree sleeve -->
    <path d="M470 140 L 1300 118 L 1300 246 L 470 226 C 476 200, 476 166, 470 140Z" fill="url(#g-red)"/>
    <path d="M470 140 C 476 166, 476 200, 470 226 L 482 226 C 488 200, 488 166, 482 140Z" fill="url(#g-gold)"/>
    <g fill="#f3d27a" opacity=".85">${[[520, 160], [560, 190], [600, 160], [540, 214], [610, 212]].map(([x, y]) => `<path d="M${x} ${y - 6} c 4 4, 4 8, 0 12 c -4 -4, -4 -8, 0 -12Z"/>`).join('')}</g>
    <!-- forearm -->
    <path d="M472 150 C 440 152, 400 154, 372 160 L 372 206 C 400 210, 440 214, 472 218Z" fill="url(#g-hskin-her)"/>
    ${bangles()}
    <!-- her palm (visible between his fingertips and her wrist) -->
    <path d="M378 156 C 360 154, 344 156, 330 162 L 330 214 C 346 220, 362 218, 378 210Z" fill="url(#g-hskin-her)"/>
    <!-- her fingertips peeking out beneath his hand -->
    <g fill="none" stroke-linecap="round">
      ${[[214, 236], [224, 250], [233, 266]].map(([y, x]) => `<path d="M332 ${y - 4} C 310 ${y + 2}, ${x + 30} ${y + 4}, ${x} ${y - 4}" stroke="#b47a55" stroke-width="15"/><path d="M332 ${y - 4} C 310 ${y + 2}, ${x + 30} ${y + 4}, ${x} ${y - 4}" stroke="url(#g-hskin-her)" stroke-width="13"/><path d="M${x + 4} ${y - 4} l -3 -1" stroke="#d65a6b" stroke-width="7"/>`).join('')}
    </g>
    <g fill="none" stroke="#9c3d1c" stroke-width="1" opacity=".7" stroke-linecap="round">
      <circle cx="356" cy="186" r="8"/><circle cx="356" cy="186" r="3.4"/>
      ${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<path d="M${r2(356 + Math.cos(a) * 9)} ${r2(186 + Math.sin(a) * 9)} l${r2(Math.cos(a) * 3.5)} ${r2(Math.sin(a) * 3.5)}"/>`; }).join('')}
      <path d="M372 168 c 4 6, 4 30, 0 40"/>
      <g fill="#9c3d1c" stroke="none">${[[290, 226], [300, 222], [270, 234], [280, 238]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1"/>`).join('')}</g>
    </g>
  </g>

  <!-- HIS hand (slides in from the left, on top) -->
  <g class="hand hand-him" filter="url(#wc-edge)">
    ${blue ? '' : `    <!-- sherwani sleeve -->
    <path d="M-700 122 L 112 136 C 106 164, 106 196, 112 226 L -700 242Z" fill="url(#g-ivory)" stroke="#d6c29b" stroke-width="1"/>
    <path d="M100 136 C 94 164, 94 196, 100 226 L 116 226 C 110 196, 110 164, 116 136Z" fill="url(#g-gold)"/>
    <g fill="#d9bf86" opacity=".7">${[[30, 160], [60, 200], [80, 158], [20, 214]].map(([x, y]) => `<path d="M${x} ${y - 5} l4 5 -4 5 -4 -5Z"/>`).join('')}</g>`}
    <!-- forearm -->
    <path d="${blue ? 'M-700 124 C -200 126, 150 138, 230 150 L 232 214 C 150 226, -200 238, -700 242Z' : 'M112 144 C 150 140, 196 142, 230 150 L 232 214 C 196 222, 150 224, 112 220Z'}" fill="url(#g-hskin-him)"/>
    ${rudraksha()}
    <!-- thumb tucked beneath -->
    <path d="M246 208 C 266 226, 288 236, 304 236" stroke="${him.line}" stroke-width="18" stroke-linecap="round" fill="none"/>
    <path d="M246 208 C 266 226, 288 236, 304 236" stroke="${him.thumb}" stroke-width="16" stroke-linecap="round" fill="none"/>
    <!-- back of hand -->
    <path d="M228 148 C 260 142, 296 144, 322 150 L 324 206 C 298 214, 262 218, 232 214Z" fill="url(#g-hskin-him)"/>
    <!-- four fingers curling down over her palm -->
    <g fill="none" stroke-linecap="round">
      ${[[156, 44], [170, 50], [184, 46], [197, 36]].map(([y, len]) => `<path d="M316 ${y} C ${316 + len * 0.55} ${y - 3}, ${316 + len * 0.9} ${y}, ${316 + len} ${y + 15}" stroke="${him.line}" stroke-width="15"/>`).join('')}
      ${[[156, 44], [170, 50], [184, 46], [197, 36]].map(([y, len]) => `<path d="M316 ${y} C ${316 + len * 0.55} ${y - 3}, ${316 + len * 0.9} ${y}, ${316 + len} ${y + 15}" stroke="url(#g-hskin-him)" stroke-width="13"/>`).join('')}
    </g>
    <!-- knuckles -->
    <g stroke="${him.vein}" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".6">
      <path d="M316 152 q 3 4 0 8 M318 166 q 3 4 0 8 M318 180 q 3 4 0 8 M316 193 q 3 4 0 8"/>
      <path d="M262 162 c 8 -3, 16 -3, 22 0 M270 190 c 8 -2, 16 -2, 22 0"/>
    </g>
    <!-- sacred thread on wrist -->
    <path d="M226 150 C 222 172, 222 194, 228 214" stroke="#d2342b" stroke-width="3" fill="none"/>
    <path d="M232 150 C 228 172, 228 194, 234 214" stroke="#f2b632" stroke-width="2" fill="none"/>
  </g>

  <!-- HER thumb resting across his knuckles (moves with her hand) -->
  <g class="hand hand-her" filter="url(#wc-edge)">
    <path d="M370 160 C 352 140, 324 138, 300 146" stroke="#b47a55" stroke-width="16" stroke-linecap="round" fill="none"/>
    <path d="M370 160 C 352 140, 324 138, 300 146" stroke="url(#g-hskin-her)" stroke-width="14" stroke-linecap="round" fill="none"/>
    <path d="M304 145 l -3 1" stroke="#d65a6b" stroke-width="8" stroke-linecap="round"/>
    <g fill="#9c3d1c">${[[330, 141], [340, 142], [350, 146], [320, 143]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>
    <ellipse cx="340" cy="142" rx="2.2" ry="7" fill="url(#g-gold)" transform="rotate(-10 340 142)"/>
  </g>
</svg>`;
}

// Shared SVG <defs>: watercolour filters + palette gradients.
// Injected once at the top of <body> so every illustration references the same definitions.

export const sharedDefs = /* svg */ `
<svg class="svg-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden">
  <defs>
    <!-- Watercolour: soft edge wobble -->
    <filter id="wc-edge" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- Watercolour: blooming background wash -->
    <filter id="wc-wash" x="-30%" y="-30%" width="160%" height="160%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="5"/>
    </filter>
    <!-- Pigment granulation texture -->
    <filter id="wc-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.09 0" result="gc"/>
      <feComposite in="gc" in2="SourceGraphic" operator="in" result="gi"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge>
    </filter>
    <filter id="cloud-blur" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>

    <!-- Antique gold -->
    <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8a6a2f"/>
      <stop offset=".28" stop-color="#d4b067"/>
      <stop offset=".5" stop-color="#f4e3ad"/>
      <stop offset=".72" stop-color="#b98f42"/>
      <stop offset="1" stop-color="#7a5a26"/>
    </linearGradient>
    <linearGradient id="g-gold-ink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7a5a24"/>
      <stop offset=".35" stop-color="#b8893a"/>
      <stop offset=".55" stop-color="#e2c57e"/>
      <stop offset=".75" stop-color="#a87d34"/>
      <stop offset="1" stop-color="#6c4d1d"/>
    </linearGradient>
    <linearGradient id="g-gold-v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f1dda0"/>
      <stop offset=".5" stop-color="#c59a4c"/>
      <stop offset="1" stop-color="#8d6a2e"/>
    </linearGradient>

    <!-- Couple palette -->
    <linearGradient id="g-skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9a07a"/><stop offset="1" stop-color="#c08560"/>
    </linearGradient>
    <linearGradient id="g-ivory" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fffbf2"/><stop offset=".6" stop-color="#f3e8d2"/><stop offset="1" stop-color="#e2d0ac"/>
    </linearGradient>
    <linearGradient id="g-pheta" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e9a46a"/><stop offset="1" stop-color="#c8693f"/>
    </linearGradient>
    <linearGradient id="g-shela" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e2b2b0"/><stop offset="1" stop-color="#c48b8f"/>
    </linearGradient>
    <linearGradient id="g-saree" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#cf7c8a"/><stop offset=".55" stop-color="#b35a6d"/><stop offset="1" stop-color="#8e3f55"/>
    </linearGradient>
    <linearGradient id="g-saree-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a24c61"/><stop offset="1" stop-color="#7d3549"/>
    </linearGradient>
    <linearGradient id="g-sage" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#a9bb92"/><stop offset="1" stop-color="#6f8660"/>
    </linearGradient>
    <linearGradient id="g-hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a2620"/><stop offset="1" stop-color="#1f1412"/>
    </linearGradient>

    <!-- Event palettes -->
    <radialGradient id="g-sun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff3b8"/><stop offset=".6" stop-color="#f7cf4d"/><stop offset="1" stop-color="#f2b631" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="g-brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e5c06a"/><stop offset=".5" stop-color="#b98a2e"/><stop offset="1" stop-color="#8a6420"/>
    </linearGradient>
    <radialGradient id="g-flame" cx=".5" cy=".8" r=".7">
      <stop offset="0" stop-color="#fff6c9"/><stop offset=".35" stop-color="#ffc94a"/><stop offset=".7" stop-color="#ef7d2c"/><stop offset="1" stop-color="#c8432a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g-light" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff6d6"/><stop offset=".4" stop-color="#f6dc9a" stop-opacity=".8"/><stop offset="1" stop-color="#f6dc9a" stop-opacity="0"/>
    </radialGradient>
  </defs>
</svg>`;

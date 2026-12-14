// Opening monogram from a short watercolour clip painted on white paper.
// Each frame is drawn onto a canvas through a tiny WebGL shader that turns the
// white paper transparent, so the painting floats on the sky. The clip plays
// once and holds its last frame. Without WebGL the clip is shown as is, with
// softly faded edges.

export function monogramVideo({ src, still, title }) {
  return /* html */ `
<div class="op-mono5" role="img" aria-label="${title}" data-still="${still || ''}">
  <canvas class="mg5-canvas" width="720" height="720" aria-hidden="true"></canvas>
  <video class="mg5-video" src="${src}" muted playsinline preload="auto" disablepictureinpicture aria-hidden="true"></video>
</div>`;
}

const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
// white → transparent: alpha from how far the darkest channel is from white,
// colour un-blended from the paper (premultiplied output)
const FS = 'precision mediump float;uniform sampler2D t;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb;' +
  'float a=clamp((1.-min(min(c.r,c.g),c.b)-.02)*2.6,0.,1.);gl_FragColor=vec4(clamp(c-1.+a,0.,1.),a);}';

function setupGL(canvas) {
  let gl;
  try { gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }); } catch { return null; }
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return null;
  const pr = gl.createProgram();
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.clearColor(0, 0, 0, 0);
  return (source) => {
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    } catch { return false; }
  };
}

// returns { play() } — call play() when the monogram should paint itself in
export function initMonogramVideo(root, { calm = false } = {}) {
  const box = root?.querySelector('.op-mono5');
  if (!box) return null;
  const canvas = box.querySelector('.mg5-canvas');
  const video = box.querySelector('.mg5-video');
  const draw = setupGL(canvas);

  const showStill = () => {
    const src = box.dataset.still;
    if (!src) { box.classList.add('no-gl'); return; }
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (draw && draw(img)) { box.classList.add('is-on'); return; }
      img.className = 'mg5-still';
      img.alt = '';
      box.append(img);
      box.classList.add('no-gl', 'is-on');
    };
    img.src = src;
  };

  if (!draw) box.classList.add('no-gl');
  if (calm) { video.remove(); showStill(); return { play() {} }; }

  let raf = 0;
  const pump = () => {
    if (draw) draw(video);
    if (!video.paused && !video.ended) {
      raf = video.requestVideoFrameCallback ? video.requestVideoFrameCallback(pump) : requestAnimationFrame(pump);
    }
  };
  video.addEventListener('ended', () => { if (draw) draw(video); });
  return {
    play() {
      box.classList.add('is-on');
      const p = video.play?.();
      const fail = () => { cancelAnimationFrame(raf); video.remove(); showStill(); };
      if (p && p.then) p.then(pump, fail); else pump();
    },
  };
}

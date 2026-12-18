import React, { useEffect, useRef } from 'react';

export interface GalaxyProps {
  density?: number;
  glowIntensity?: number;
  flareIntensity?: number;
  starSpeed?: number;
  mouseRepulsion?: boolean;
  clickWarp?: boolean;
  starColors?: string[];
  hueShift?: number;
  saturation?: number;
  starSize?: number;
  twinkleIntensity?: number;
  speed?: number;
  rotationSpeed?: number;
  layers?: number;
  direction?: 'forward' | 'backward';
  repulsionStrength?: number;
  mouseInteraction?: boolean;
  intro?: boolean;
  lightMode?: boolean;
}

const VERT_SHADER = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG_SHADER = `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform float uDensity;
uniform float uGlowIntensity;
uniform float uFlareIntensity;
uniform float uStarSpeed;
uniform float uHueShift;
uniform float uSaturation;
uniform float uStarSize;
uniform float uTwinkleIntensity;
uniform float uRotationSpeed;
uniform float uRepulsionStrength;
uniform float uMouseRepulsion;
uniform float uWarp;
uniform float uIntro;
uniform float uLayers;
uniform float uDirection;
uniform float uLightMode;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

mat2 rot(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

vec3 starLayer(vec2 uv, float layerIdx, float time) {
  vec3 col = vec3(0.0);
  vec2 gv = fract(uv) - 0.5;
  vec2 id = floor(uv);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offs = vec2(float(x), float(y));
      float n = hash21(id + offs);
      float n2 = fract(n * 345.32);
      float n3 = fract(n * 812.17);

      if (n > clamp(1.0 - 0.72 * uDensity, 0.08, 0.95)) {
        vec2 pos = offs + vec2(n, n2) - 0.5;
        vec2 delta = gv - pos;
        float d = length(delta) / max(0.35, uStarSize);

        float starCore = smoothstep(0.11, 0.0, d);
        float glow = (uGlowIntensity * 0.045) / (d + 0.045);

        // Optical cross-flare on brighter stars
        float flare = 0.0;
        if (n3 > 0.74) {
          float rx = max(0.0, 1.0 - abs(delta.x * delta.y * 1400.0)) * smoothstep(0.45, 0.0, d);
          flare = rx * uFlareIntensity * 0.42;
        }

        float twinkle = 1.0 - uTwinkleIntensity + uTwinkleIntensity * (0.5 + 0.5 * sin(time * (2.0 + n2 * 4.0) + n * 42.0));
        float sizeScale = 0.45 + 0.55 * n3;

        float hue = fract(uHueShift / 360.0 + n2 * 0.12);
        vec3 starColor = hsv2rgb(vec3(hue, uSaturation, 1.0));

        col += starColor * (starCore + glow + flare) * twinkle * sizeScale;
      }
    }
  }
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
  vec2 mouseUv = (uMouse * uResolution.xy - 0.5 * uResolution.xy) / uResolution.y;

  // Mouse repulsion & subtle parallax
  if (uMouseActive > 0.01) {
    vec2 diff = uv - mouseUv;
    float dist = length(diff);
    if (uMouseRepulsion > 0.5 && dist < 0.42 && dist > 0.0001) {
      float push = (1.0 - dist / 0.42);
      uv += normalize(diff) * push * push * 0.08 * uRepulsionStrength;
    }
    uv += mouseUv * 0.035;
  }

  // Click warp distortion
  uv *= 1.0 - uWarp * 0.18;

  vec3 bg = uLightMode > 0.5 ? vec3(0.96, 0.96, 0.98) : vec3(0.035, 0.035, 0.043);
  vec3 acc = vec3(0.0);

  float numLayers = clamp(uLayers, 1.0, 6.0);
  for (float i = 0.0; i < 6.0; i++) {
    if (i >= numLayers) break;
    float depth = fract((i / numLayers) + uTime * uStarSpeed * 0.07 * uDirection);
    float scale = mix(14.0, 1.8, depth);
    float fade = depth * smoothstep(1.0, 0.85, depth);
    vec2 layerUv = uv * rot(uTime * uRotationSpeed * (0.2 + i * 0.05)) * scale + i * 47.3;
    acc += starLayer(layerUv, i, uTime) * fade;
  }

  vec3 finalCol = uLightMode > 0.5 ? (bg - acc * 0.8) : (bg + acc * 0.72);
  finalCol = mix(bg, finalCol, uIntro);
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

export const Galaxy: React.FC<GalaxyProps> = ({
  density = 1,
  glowIntensity = 0.3,
  flareIntensity = 1,
  starSpeed = 0.5,
  mouseRepulsion = true,
  clickWarp = true,
  hueShift = 140,
  saturation = 0,
  starSize = 1,
  twinkleIntensity = 0.3,
  speed = 1,
  rotationSpeed = 0.1,
  layers = 4,
  direction = 'forward',
  repulsionStrength = 2,
  mouseInteraction = true,
  intro = true,
  lightMode = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SHADER);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;

    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uLoc = (name: string) => gl.getUniformLocation(prog, name);
    const uniforms = {
      time: uLoc('uTime'),
      res: uLoc('uResolution'),
      mouse: uLoc('uMouse'),
      mouseActive: uLoc('uMouseActive'),
      density: uLoc('uDensity'),
      glow: uLoc('uGlowIntensity'),
      flare: uLoc('uFlareIntensity'),
      starSpeed: uLoc('uStarSpeed'),
      hueShift: uLoc('uHueShift'),
      saturation: uLoc('uSaturation'),
      starSize: uLoc('uStarSize'),
      twinkle: uLoc('uTwinkleIntensity'),
      rotSpeed: uLoc('uRotationSpeed'),
      repStrength: uLoc('uRepulsionStrength'),
      mouseRep: uLoc('uMouseRepulsion'),
      warp: uLoc('uWarp'),
      intro: uLoc('uIntro'),
      layers: uLoc('uLayers'),
      dir: uLoc('uDirection'),
      lightMode: uLoc('uLightMode'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.floor((container.clientWidth || window.innerWidth) * dpr);
      const h = Math.floor((container.clientHeight || window.innerHeight) * dpr);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0 };
    let warpVal = 0;

    const onMove = (e: MouseEvent) => {
      if (!mouseInteraction) return;
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.ty = 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height);
      mouse.active = 1;
    };
    const onLeave = () => {
      mouse.active = 0;
    };
    const onClick = () => {
      if (clickWarp) warpVal = 1.0;
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('click', onClick);
    window.addEventListener('resize', resize);

    const start = performance.now();
    let raf = 0;

    const render = (now: number) => {
      const elapsed = ((now - start) / 1000) * speed;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      warpVal *= 0.92;
      const introProg = intro ? Math.min(1, ((now - start) / 1000) / 1.2) : 1;

      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl.uniform2f(uniforms.mouse, mouse.x, mouse.y);
      gl.uniform1f(uniforms.mouseActive, mouseInteraction ? mouse.active : 0);
      gl.uniform1f(uniforms.density, density);
      gl.uniform1f(uniforms.glow, glowIntensity);
      gl.uniform1f(uniforms.flare, flareIntensity);
      gl.uniform1f(uniforms.starSpeed, starSpeed);
      gl.uniform1f(uniforms.hueShift, hueShift);
      gl.uniform1f(uniforms.saturation, saturation);
      gl.uniform1f(uniforms.starSize, starSize);
      gl.uniform1f(uniforms.twinkle, twinkleIntensity);
      gl.uniform1f(uniforms.rotSpeed, rotationSpeed);
      gl.uniform1f(uniforms.repStrength, repulsionStrength);
      gl.uniform1f(uniforms.mouseRep, mouseRepulsion ? 1 : 0);
      gl.uniform1f(uniforms.warp, warpVal);
      gl.uniform1f(uniforms.intro, introProg);
      gl.uniform1f(uniforms.layers, layers);
      gl.uniform1f(uniforms.dir, direction === 'backward' ? -1 : 1);
      gl.uniform1f(uniforms.lightMode, lightMode ? 1 : 0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, [
    density,
    glowIntensity,
    flareIntensity,
    starSpeed,
    mouseRepulsion,
    clickWarp,
    hueShift,
    saturation,
    starSize,
    twinkleIntensity,
    speed,
    rotationSpeed,
    layers,
    direction,
    repulsionStrength,
    mouseInteraction,
    intro,
    lightMode,
  ]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'relative' }} />;
};

export default Galaxy;

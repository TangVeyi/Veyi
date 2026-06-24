import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Vec2 } from 'ogl';
import './DarkVeil.css';

const vertex = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragment = `
#ifdef GL_ES
precision highp float;
#endif

uniform vec2 uResolution;
uniform float uTime;
uniform float uHueShift;
uniform float uNoise;
uniform float uScan;
uniform float uScanFreq;
uniform float uWarp;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotate = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = rotate * p * 2.05 + 0.17;
    amplitude *= 0.52;
  }
  return value;
}

mat3 rgb2yiq = mat3(0.299, 0.587, 0.114, 0.596, -0.274, -0.322, 0.211, -0.523, 0.312);
mat3 yiq2rgb = mat3(1.0, 0.956, 0.621, 1.0, -0.272, -0.647, 1.0, -1.106, 1.703);

vec3 hueShiftRGB(vec3 color, float degrees) {
  vec3 yiq = rgb2yiq * color;
  float rad = radians(degrees);
  float c = cos(rad);
  float s = sin(rad);
  vec3 shifted = vec3(yiq.x, yiq.y * c - yiq.z * s, yiq.y * s + yiq.z * c);
  return clamp(yiq2rgb * shifted, 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= uResolution.x / uResolution.y;

  float t = uTime;
  vec2 warp = vec2(
    sin((p.y * 2.6 + t * 0.42) * 3.14159),
    cos((p.x * 2.2 - t * 0.36) * 3.14159)
  ) * uWarp;

  vec2 q = p + warp * 0.18;
  float veil = fbm(q * 1.35 + vec2(t * 0.12, -t * 0.08));
  float veil2 = fbm(q * 2.2 + vec2(-t * 0.16, t * 0.11));
  float ribbon = smoothstep(0.18, 0.92, sin((q.x * 1.1 + q.y * 0.7 + veil * 1.7 + t * 0.28) * 3.14159) * 0.5 + 0.5);

  vec3 ink = vec3(0.018, 0.012, 0.028);
  vec3 violet = vec3(0.53, 0.36, 0.88);
  vec3 lavender = vec3(0.84, 0.76, 1.0);
  vec3 midnight = vec3(0.08, 0.045, 0.13);

  float vignette = smoothstep(1.25, 0.15, length(p));
  vec3 color = mix(ink, midnight, veil * 0.62);
  color = mix(color, violet, ribbon * 0.38 + veil2 * 0.18);
  color = mix(color, lavender, pow(max(veil - 0.38, 0.0), 1.8) * 0.65);
  color *= 0.52 + vignette * 0.74;

  float scanline = sin(gl_FragCoord.y * uScanFreq) * 0.5 + 0.5;
  color *= 1.0 - scanline * scanline * uScan;
  color += (hash(gl_FragCoord.xy + t) - 0.5) * uNoise;
  color = hueShiftRGB(color, uHueShift);

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export default function DarkVeil({
  hueShift = 0,
  noiseIntensity = 0,
  scanlineIntensity = 0,
  speed = 0.5,
  scanlineFrequency = 0,
  warpAmount = 0,
  resolutionScale = 1,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas.parentElement;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      canvas,
      alpha: false,
    });

    const gl = renderer.gl;
    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new Vec2() },
        uHueShift: { value: hueShift },
        uNoise: { value: noiseIntensity },
        uScan: { value: scanlineIntensity },
        uScanFreq: { value: scanlineFrequency },
        uWarp: { value: warpAmount },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    function resize() {
      const width = Math.max(1, parent.clientWidth);
      const height = Math.max(1, parent.clientHeight);
      renderer.setSize(width * resolutionScale, height * resolutionScale);
      program.uniforms.uResolution.value.set(width, height);
    }

    const start = performance.now();
    let frame = 0;

    function loop() {
      program.uniforms.uTime.value = ((performance.now() - start) / 1000) * speed;
      program.uniforms.uHueShift.value = hueShift;
      program.uniforms.uNoise.value = noiseIntensity;
      program.uniforms.uScan.value = scanlineIntensity;
      program.uniforms.uScanFreq.value = scanlineFrequency;
      program.uniforms.uWarp.value = warpAmount;
      renderer.render({ scene: mesh });
      frame = requestAnimationFrame(loop);
    }

    resize();
    loop();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      renderer.gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [hueShift, noiseIntensity, scanlineIntensity, speed, scanlineFrequency, warpAmount, resolutionScale]);

  return <canvas ref={ref} className="darkveil-canvas" />;
}

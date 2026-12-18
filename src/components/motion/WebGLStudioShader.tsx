"use client";

import { useEffect, useRef, useState } from "react";

export type StudioShaderVariant =
  | "hero-light"
  | "obsidian-gallery"
  | "obsidian-finale";

interface WebGLStudioShaderProps {
  variant: StudioShaderVariant;
  className?: string;
}

const VERTEX_SHADER_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

// Minimal, ultra-smooth 2-octave simplex flow strictly for broad studio light physics
const GLSL_COMMON = `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uPtr;
  uniform float uPtrActive;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289v2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289v2(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float softFlow(vec2 p) {
    return snoise(p) * 0.68 + snoise(p * 1.9 + vec2(3.1, 1.7)) * 0.32;
  }

  float hashDither(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
`;

// 1. Hero Softbox Studio Light (#FFFFFF base -> sculpted gallery silk light behind product stage)
const FRAG_HERO_LIGHT = `
  ${GLSL_COMMON}
  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 ptr = (uPtr - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.14;

    // Gentle centered studio softbox framing the hero showcase cleanly
    vec2 lightCenter = vec2(0.0 + sin(t * 0.7) * 0.14, -0.18)
      + (ptr - vec2(0.0, 0.0)) * 0.08 * uPtrActive;

    float dMain = length((p - lightCenter) * vec2(0.68, 1.15));
    float softbox = exp(-dMain * dMain * 2.0);

    // Whisper-soft studio wave across upper margins, keeping pure crisp white under H1
    float wave = softFlow(p * 0.48 + vec2(t * 0.22, -t * 0.14));
    float lowerMask = smoothstep(0.45, -0.35, p.y);

    vec3 whiteBase = vec3(1.0, 1.0, 1.0);
    vec3 mistWarm = vec3(0.968, 0.968, 0.956);
    vec3 emeraldAir = vec3(0.905, 0.980, 0.932);
    vec3 limeAir = vec3(0.968, 0.996, 0.865);

    vec3 col = whiteBase;
    col = mix(col, mistWarm, smoothstep(-0.2, 0.8, wave) * 0.45 * lowerMask);
    col = mix(col, emeraldAir, softbox * 0.52 * mix(0.28, 1.0, lowerMask));
    col = mix(col, limeAir, pow(softbox, 2.0) * 0.35 * lowerMask);

    // Subtle interactive pointer light sheen
    float ptrSpot = exp(-pow(length(p - ptr), 2.0) * 4.8) * uPtrActive;
    col = mix(col, limeAir, ptrSpot * 0.18);

    // Zero-banding micro dither
    col += (hashDither(gl_FragCoord.xy) - 0.5) * 0.004;

    gl_FragColor = vec4(col, 1.0);
  }
`;

// 2. Obsidian Gallery Overhead Studio Dome (#0A0A0C base -> velvet architectural light pool)
const FRAG_OBSIDIAN_GALLERY = `
  ${GLSL_COMMON}
  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 ptr = (uPtr - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.15;

    // Wide overhead studio dome casting subtle architectural sheen behind the 6x2 sticker sheet
    vec2 domeCenter = vec2(0.08 + sin(t * 0.7) * 0.14, 0.56)
      + vec2(ptr.x * 0.12, ptr.y * 0.05) * uPtrActive;
    float dDome = length((p - domeCenter) * vec2(0.62, 1.35));
    float dome = exp(-dDome * dDome * 2.2);

    // One ultra-smooth sculpted optical light arc grazing the lower-right horizon
    float flow = softFlow(p * 0.48 + vec2(t * 0.2, -t * 0.12));
    float arcDist = abs(p.y - (-0.06 + sin(p.x * 0.9 - t * 0.55) * 0.14 + flow * 0.09));
    float arcSoft = exp(-arcDist * arcDist * 9.5);
    float arcRim = exp(-arcDist * 22.0);

    vec3 obsidian = vec3(0.039, 0.039, 0.047);
    vec3 velvetSlate = vec3(0.072, 0.078, 0.084);
    vec3 emerald = vec3(0.086, 0.639, 0.290);
    vec3 acidLime = vec3(0.808, 1.0, 0.0);

    vec3 col = mix(obsidian, velvetSlate, dome * 0.68);
    col += emerald * dome * 0.11;
    col += emerald * arcSoft * 0.11;
    col += mix(emerald, acidLime, 0.72) * arcRim * 0.13 * smoothstep(-0.7, 0.6, p.x);

    // Subtle pointer specular highlight
    float ptrHalo = exp(-pow(length(p - ptr), 2.0) * 4.5) * uPtrActive;
    col += mix(emerald, acidLime, 0.45) * ptrHalo * 0.075;

    // Velvet top & bottom edge seal into exact #0A0A0C
    float seamMask = smoothstep(0.0, 0.12, uv.y) * smoothstep(1.0, 0.88, uv.y);
    col = mix(obsidian, col, seamMask);

    col += (hashDither(gl_FragCoord.xy) - 0.5) * 0.008;

    gl_FragColor = vec4(col, 1.0);
  }
`;

// 3. Obsidian Closing Horizon Dome (#0A0A0C base -> monumental serene studio horizon rim)
const FRAG_OBSIDIAN_FINALE = `
  ${GLSL_COMMON}
  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 ptr = (uPtr - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.16;

    // Architectural studio horizon light curving gracefully across the top edge of the Closing CTA
    // Never cuts behind body text or the right spec rows; fades cleanly to pure #0A0A0C in footer
    float flow = softFlow(vec2(p.x * 0.45 + t * 0.22, p.y * 0.55 - t * 0.12));

    // Gentle upward-curving eclipse rim anchored at the top-right studio ceiling
    vec2 ceilingSpot = vec2(0.28 + sin(t * 0.65) * 0.12, 0.62)
      + vec2(ptr.x * 0.14, ptr.y * 0.04) * uPtrActive;
    float dCeiling = length((p - ceilingSpot) * vec2(0.58, 1.42));
    float ceilingPool = exp(-dCeiling * dCeiling * 2.1);

    // Crisp luminous horizon fillet locked directly onto the CTA/footer border-b divider (uv.y ~ 0.425)
    float dividerWave = 0.425 + sin(p.x * 1.0 - t * 0.6) * 0.006 + flow * 0.007;
    float dHorizon = abs(uv.y - dividerWave);
    float horizonSheen = exp(-dHorizon * 14.0) * smoothstep(0.30, 0.44, uv.y);
    float horizonRim = exp(-dHorizon * 82.0);

    float ctaZone = smoothstep(0.34, 0.56, uv.y);
    float rightAccent = smoothstep(-0.55, 0.72, p.x);

    vec3 obsidian = vec3(0.039, 0.039, 0.047);
    vec3 emerald = vec3(0.086, 0.639, 0.290);
    vec3 acidLime = vec3(0.808, 1.0, 0.0);

    vec3 col = obsidian;
    col += emerald * ceilingPool * ctaZone * (0.20 + 0.10 * rightAccent);
    col += mix(emerald, acidLime, 0.65) * pow(ceilingPool, 2.2) * ctaZone * 0.12 * rightAccent;

    // Clean razor-soft optical horizon line separating Closing CTA from Footer
    col += emerald * horizonSheen * (0.14 + 0.10 * rightAccent);
    col += mix(emerald, acidLime, 0.78) * horizonRim * (0.20 + 0.16 * rightAccent);

    // Subtle pointer warmth in CTA band only
    float ptrHalo = exp(-pow(length(p - ptr), 2.0) * 4.2) * uPtrActive * ctaZone;
    col += mix(emerald, acidLime, 0.45) * ptrHalo * 0.08;

    col += (hashDither(gl_FragCoord.xy) - 0.5) * 0.008;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const FRAGMENT_SHADERS: Record<StudioShaderVariant, string> = {
  "hero-light": FRAG_HERO_LIGHT,
  "obsidian-gallery": FRAG_OBSIDIAN_GALLERY,
  "obsidian-finale": FRAG_OBSIDIAN_FINALE,
};

const FALLBACK_STYLES: Record<StudioShaderVariant, string> = {
  "hero-light":
    "radial-gradient(58% 54% at 76% 42%, rgba(22, 163, 74, 0.08), transparent 70%), radial-gradient(48% 42% at 86% 24%, rgba(206, 255, 0, 0.12), transparent 68%), #FFFFFF",
  "obsidian-gallery":
    "radial-gradient(64% 46% at 54% 12%, rgba(22, 163, 74, 0.14), transparent 72%), #0A0A0C",
  "obsidian-finale":
    "radial-gradient(62% 44% at 68% 10%, rgba(22, 163, 74, 0.18), transparent 70%), #0A0A0C",
};

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WebGLStudioShader({
  variant,
  className = "",
}: WebGLStudioShaderProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      const raf = requestAnimationFrame(() => setUseStaticFallback(true));
      return () => cancelAnimationFrame(raf);
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADERS[variant]);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      const raf = requestAnimationFrame(() => setUseStaticFallback(true));
      return () => cancelAnimationFrame(raf);
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      const raf = requestAnimationFrame(() => setUseStaticFallback(true));
      return () => cancelAnimationFrame(raf);
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      const raf = requestAnimationFrame(() => setUseStaticFallback(true));
      return () => cancelAnimationFrame(raf);
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPtr = gl.getUniformLocation(program, "uPtr");
    const uPtrActive = gl.getUniformLocation(program, "uPtrActive");

    let targetPtrX = 0.7;
    let targetPtrY = 0.55;
    let currPtrX = 0.7;
    let currPtrY = 0.55;
    let targetActive = 0;
    let currActive = 0;

    let isVisible = true;
    let isHidden = document.hidden;
    let rafId = 0;
    let startTime = performance.now();

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const scale = rect.width > 1100 ? 0.8 : 0.95;
      const w = Math.max(2, Math.floor(rect.width * dpr * scale));
      const h = Math.max(2, Math.floor(rect.height * dpr * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const drawFrame = (now: number) => {
      const elapsed = prefersReduced ? 3.2 : (now - startTime) * 0.001;
      currPtrX += (targetPtrX - currPtrX) * 0.06;
      currPtrY += (targetPtrY - currPtrY) * 0.06;
      currActive += (targetActive - currActive) * 0.05;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPtr, currPtrX, currPtrY);
      gl.uniform1f(uPtrActive, currActive);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const loop = (now: number) => {
      if (!isVisible || isHidden || prefersReduced) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawFrame(performance.now());
        return;
      }
      if (!rafId && isVisible && !isHidden) {
        rafId = requestAnimationFrame(loop);
      }
    };

    resize();
    startLoop();

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawFrame(performance.now());
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "140px" }
    );
    io.observe(host);

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || prefersReduced) return;
      const rect = host.getBoundingClientRect();
      if (
        e.clientY >= rect.top - 60 &&
        e.clientY <= rect.bottom + 60 &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right
      ) {
        targetPtrX = (e.clientX - rect.left) / Math.max(rect.width, 1);
        targetPtrY = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
        targetActive = 1;
      } else {
        targetActive = 0;
      }
    };

    const onVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden) {
        startTime = performance.now() - 1000;
        startLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    if (hasFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (hasFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      style={{ background: FALLBACK_STYLES[variant] }}
    >
      {!useStaticFallback && (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </div>
  );
}

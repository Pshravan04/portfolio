import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export interface ApertureBlurTransitionProps {
  transitionKey: string | number;
  children: React.ReactNode;
  duration?: number;
  onRest?: () => void;
  className?: string;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_progress;
  uniform vec2 u_resolution;

  void main() {
    if (u_progress <= 0.001 || u_progress >= 0.999) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 center = vec2(0.5, 0.5);
    float dist = length((v_uv - center) * aspect);

    // Iris closes to midpoint (0.5), then opens back out
    float tri = 1.0 - abs(u_progress * 2.0 - 1.0);
    float radius = mix(0.95, 0.0, tri);
    float softness = 0.28 + tri * 0.22;

    float mask = smoothstep(radius - softness, radius + softness, dist);
    float vignette = smoothstep(0.15, 0.9, tri);

    // Subtle warm ink + cream aperture veil
    vec3 dark = vec3(0.071, 0.071, 0.071);
    vec3 cream = vec3(0.992, 0.976, 0.812);
    vec3 col = mix(dark, cream, 0.08 * (1.0 - dist));

    float alpha = clamp(mask * 0.88 + vignette * 0.35, 0.0, 0.94) * sin(u_progress * 3.14159265);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const ApertureBlurTransition: React.FC<ApertureBlurTransitionProps> = ({
  transitionKey,
  children,
  duration = 420,
  onRest,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [displayed, setDisplayed] = useState<React.ReactNode>(children);
  const [blurAmt, setBlurAmt] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<{
    gl: WebGLRenderingContext;
    uProgress: WebGLUniformLocation | null;
    uRes: WebGLUniformLocation | null;
  } | null>(null);
  const prevKeyRef = useRef<string | number>(transitionKey);
  const rafRef = useRef<number | null>(null);
  const latestChildrenRef = useRef(children);

  useEffect(() => {
    latestChildrenRef.current = children;
  }, [children]);

  // Initialize persistent WebGL overlay once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    glRef.current = {
      gl,
      uProgress: gl.getUniformLocation(prog, 'u_progress'),
      uRes: gl.getUniformLocation(prog, 'u_resolution'),
    };

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      glRef.current = null;
    };
  }, [prefersReduced]);

  useEffect(() => {
    const prevKey = prevKeyRef.current;
    if (prevKey === transitionKey) {
      return;
    }
    prevKeyRef.current = transitionKey;

    if (prefersReduced || prevKey === 'none' || transitionKey === 'none') {
      rafRef.current = requestAnimationFrame(() => {
        setDisplayed(latestChildrenRef.current);
        setBlurAmt(0);
        onRest?.();
      });
      return () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    let swapped = false;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Midpoint content swap under the aperture blur sweep
      if (!swapped && t >= 0.48) {
        swapped = true;
        setDisplayed(latestChildrenRef.current);
      }

      const tri = 1 - Math.abs(t * 2 - 1);
      setBlurAmt(tri * 10);

      const ctx = glRef.current;
      const canvas = canvasRef.current;
      if (ctx && canvas) {
        const w = canvas.clientWidth || 320;
        const h = canvas.clientHeight || 160;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        ctx.gl.viewport(0, 0, canvas.width, canvas.height);
        ctx.gl.clearColor(0, 0, 0, 0);
        ctx.gl.clear(ctx.gl.COLOR_BUFFER_BIT);
        ctx.gl.uniform1f(ctx.uProgress, t);
        ctx.gl.uniform2f(ctx.uRes, canvas.width, canvas.height);
        ctx.gl.drawArrays(ctx.gl.TRIANGLE_STRIP, 0, 4);
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setBlurAmt(0);
        onRest?.();
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [transitionKey, duration, prefersReduced, onRest]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        style={{
          filter: blurAmt > 0.1 ? `blur(${blurAmt.toFixed(1)}px)` : 'none',
          transform: blurAmt > 0.1 ? `scale(${(1 + blurAmt * 0.004).toFixed(4)})` : 'scale(1)',
        }}
        className="h-full w-full"
      >
        {displayed ?? children}
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
};

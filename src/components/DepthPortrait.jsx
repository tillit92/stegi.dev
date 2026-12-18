import { useEffect, useRef, useState } from "react";

// Fake-3D portrait: a precomputed depth map (public/til-portrait-depth.png,
// generated once offline with Depth Anything V2) shifts each pixel by its depth
// as the pointer moves. Visitors only download two images and run one tiny
// fragment shader; nothing is estimated in the browser.
//
// The plain <img> is always rendered first (fast LCP, no-JS, mobile, reduced
// motion). The canvas fades in on top only when WebGL is available and the
// device has a fine pointer.

const VERTEX = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D u_image;
uniform sampler2D u_depth;
uniform vec2 u_offset;
varying vec2 v_uv;
void main() {
  // Near pixels (bright in the depth map) move more than far ones
  float depth = texture2D(u_depth, v_uv).r;
  vec2 uv = v_uv + u_offset * (depth - 0.35);
  gl_FragColor = texture2D(u_image, uv);
}`;

// Max shift as a fraction of the image size; small keeps the face from smearing
const STRENGTH = 0.016;
// Pointer smoothing per frame (0..1); lower = softer lag
const EASE = 0.08;

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
};

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const uploadTexture = (gl, unit, image) => {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  return texture;
};

export const DepthPortrait = ({ src, depthSrc, width, height, alt, className, imgClassName }) => {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;

    let disposed = false;
    let frame = 0;
    let visible = true;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let offsetLocation = null;

    const draw = () => {
      gl.uniform2f(offsetLocation, current.x * STRENGTH, current.y * STRENGTH);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    // Only animate while the pointer is still settling; idle = zero GPU work
    const tick = () => {
      frame = 0;
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      draw();
      const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
      if (!settled && visible) frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (offsetLocation) draw();
    };

    const onPointer = (event) => {
      // -1..1 from the viewport centre; inverted so the face turns toward the cursor
      target.x = -((event.clientX / window.innerWidth) * 2 - 1);
      target.y = -((event.clientY / window.innerHeight) * 2 - 1);
      schedule();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    const resizeObserver = new ResizeObserver(resize);

    Promise.all([loadImage(src), loadImage(depthSrc)])
      .then(([image, depth]) => {
        if (disposed) return;
        const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
        const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
        if (!vs || !fs) return;
        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const posLocation = gl.getAttribLocation(program, "a_pos");
        gl.enableVertexAttribArray(posLocation);
        gl.vertexAttribPointer(posLocation, 2, gl.FLOAT, false, 0, 0);

        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        uploadTexture(gl, 0, image);
        uploadTexture(gl, 1, depth);
        gl.uniform1i(gl.getUniformLocation(program, "u_image"), 0);
        gl.uniform1i(gl.getUniformLocation(program, "u_depth"), 1);
        offsetLocation = gl.getUniformLocation(program, "u_offset");

        resize();
        resizeObserver.observe(canvas);
        observer.observe(canvas);
        window.addEventListener("pointermove", onPointer, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        setReady(true);
      })
      .catch(() => {
        // Depth map missing or decode failed: keep the static image
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [src, depthSrc]);

  return (
    <div className={className} style={{ aspectRatio: `${width} / ${height}` }}>
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        // React 18 only passes the lowercase attribute through to the DOM
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority="high"
        className={`${imgClassName} transition-opacity duration-300 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

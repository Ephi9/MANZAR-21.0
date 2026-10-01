// ShaderDemo_ATC.tsx (High-Performance, Mobile-Optimized WebGL2 Raymarcher)
"use client"

import React, { useEffect, useRef } from "react"

const vertSrc = `#version 300 es
precision highp float;
layout(location=0) in vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`

const fragSrc = `#version 300 es
precision highp float;
precision highp int;
out vec4 fragColor;

uniform vec2  u_res;
uniform float u_time;
uniform float u_max_steps;

void main(){
  // Aspect-ratio independent normalized coordinates (centered at 0,0)
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  float t = u_time * 0.35;

  vec3 rayDir = normalize(vec3(uv, -1.2));
  vec3 o = vec3(0.0);

  vec3 p = vec3(0.0);
  vec3 v = vec3(1.0, 2.0, 6.0);
  float z = 1.0;
  float d = 1.0;
  float f = 1.0;

  // Adaptive raymarch step count
  for ( float i = 0.0; i < u_max_steps; i += 1.0 )
  {
    p = z * rayDir;

    vec4 m = cos((p + sin(p)).y * 0.4 + vec4(0.0, 33.0, 11.0, 0.0));
    p.xz = mat2(m.x, -m.y, m.y, m.x) * p.xz;

    p.x += t * 1.5;

    float expTerm = exp(clamp(p.y * 0.2, -8.0, 8.0));
    d = length(cos(p / v) * v + v.zxx / 7.0);
    f = 2.0 + d / max(expTerm, 0.05);
    z += d / max(f, 0.1);

    // Deep cosmic violet, indigo, and warm gold ray coloration
    vec3 rayColor = vec3(0.38, 0.22, 0.90) * (cos(p.x * 0.1 + v) * 0.5 + 0.5)
                  + vec3(0.92, 0.58, 0.15) * (sin(p.z * 0.15 + t) * 0.5 + 0.5);

    // Bounded intensity accumulation that NEVER blows up to white
    float intensity = 0.055 / max(d * f * z, 0.4);
    o += rayColor * intensity;
  }

  // Soft filmic compression - highlights smoothly curve, NEVER saturate to solid white
  vec3 col = o;
  col = col / (1.0 + col);
  col = pow(col, vec3(1.4)); // Deepens shadows for rich velvet blacks

  // Smooth edge vignette to frame the scene
  vec2 uvVignette = gl_FragCoord.xy / u_res - 0.5;
  float vignette = smoothstep(0.9, 0.25, length(uvVignette));
  col *= vignette * 0.85;

  fragColor = vec4(col, 1.0);
}`

interface ShaderDemoATCProps {
  className?: string
  style?: React.CSSProperties
  height?: string | number
}

export default function ShaderDemo_ATC({
  className,
  style,
  height,
}: ShaderDemoATCProps = {}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const preRef = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const pre = preRef.current
    if (!canvas) return

    // Detect mobile / low-power hardware
    const isMobile =
      typeof window !== "undefined" &&
      (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) ||
        window.innerWidth < 768)

    // Hardware-optimized WebGL2 context
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false, // Disabling MSAA on raymarchers cuts fragment shader cost significantly on mobile
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: "high-performance",
    })

    if (!gl) {
      if (pre) pre.textContent = "WebGL2 not supported on this device"
      return
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(sh) || "compile error")
      return sh
    }
    const link = (vs: string, fs: string) => {
      const p = gl.createProgram()!
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs))
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs))
      gl.linkProgram(p)
      if (!gl.getProgramParameter(p, gl.LINK_STATUS))
        throw new Error(gl.getProgramInfoLog(p) || "link error")
      return p
    }

    let prog: WebGLProgram
    try {
      prog = link(vertSrc, fragSrc)
    } catch (e: any) {
      if (pre) pre.textContent = "Shader error:\n" + e.message
      return
    }

    gl.useProgram(prog)

    const buf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, "u_res")
    const uTime = gl.getUniformLocation(prog, "u_time")
    const uMaxSteps = gl.getUniformLocation(prog, "u_max_steps")

    // Set step count: 30 steps on mobile (saves 40% GPU load), 45 steps on desktop
    const maxSteps = isMobile ? 30.0 : 45.0
    gl.uniform1f(uMaxSteps, maxSteps)

    // Dynamic resolution scaling:
    // On mobile, render at DPR ~0.75 - 1.0 (capped max width 720px) to prevent GPU thermal throttling.
    // On desktop, cap DPR at 1.25 for crispness without wasting cycles.
    const resize = () => {
      if (!canvas) return
      const rawDpr = window.devicePixelRatio || 1
      const dpr = isMobile
        ? Math.min(rawDpr * 0.65, 1.0)
        : Math.min(rawDpr, 1.25)

      const rect = canvas.getBoundingClientRect()
      let w = Math.round((rect.width || canvas.clientWidth || window.innerWidth) * dpr)
      let h = Math.round((rect.height || canvas.clientHeight || window.innerHeight) * dpr)

      // Clamp max dimensions on mobile to prevent excessive pixel fill rate
      if (isMobile) {
        const maxDim = 800
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h)
          w = Math.round(w * ratio)
          h = Math.round(h * ratio)
        }
      }

      if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }

    // ResizeObserver
    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        resize()
      })
      if (canvas.parentElement) {
        resizeObserver.observe(canvas.parentElement)
      } else {
        resizeObserver.observe(canvas)
      }
    }

    window.addEventListener("resize", resize, { passive: true })
    resize()

    // Visibility management: Pause rendering completely when offscreen or tab is backgrounded
    let isVisible = true
    let io: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isVisible = entry.isIntersecting
          }
        },
        { threshold: 0.05 }
      )
      io.observe(canvas)
    }

    const onVisibilityChange = () => {
      isVisible = !document.hidden
    }
    document.addEventListener("visibilitychange", onVisibilityChange)

    // Context loss handler (prevents crashes when Android kills GPU context)
    const onContextLost = (e: Event) => {
      e.preventDefault()
      cancelAnimationFrame(raf)
    }
    canvas.addEventListener("webglcontextlost", onContextLost, false)

    // Frame-rate throttle (60 FPS on desktop, 45-50 FPS on mobile to eliminate thermal throttling)
    let raf = 0
    let lastTime = performance.now()
    const targetFps = isMobile ? 45 : 60
    const frameInterval = 1000 / targetFps
    const t0 = performance.now()

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)

      // Skip draw if offscreen or tab hidden
      if (!isVisible) return

      const delta = now - lastTime
      if (delta < frameInterval) return
      lastTime = now - (delta % frameInterval)

      const t = (now - t0) / 1000
      gl.uniform1f(uTime, t)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      canvas.removeEventListener("webglcontextlost", onContextLost)
      if (io) {
        io.disconnect()
      }
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
      if (gl) {
        gl.deleteBuffer(buf)
        gl.deleteProgram(prog)
      }
    }
  }, [])

  const isAbsolute = className?.includes("absolute")
  const defaultHeight = height ?? (isAbsolute ? "100%" : "100vh")

  return (
    <div
      className={className}
      style={{
        position: isAbsolute ? undefined : "relative",
        ...style,
      }}
    >
      <canvas
        ref={ref}
        style={{
          width: "100%",
          height:
            typeof defaultHeight === "number"
              ? `${defaultHeight}px`
              : defaultHeight,
          display: "block",
          background: "#000",
          imageRendering: "auto",
        }}
      />
      <pre
        ref={preRef}
        style={{
          position: "absolute",
          top: 8,
          left: 8,
          color: "#0f0",
          whiteSpace: "pre-wrap",
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    </div>
  )
}

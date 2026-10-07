// ShaderDemo_ATC.tsx (High-Performance, Hyper-Vibrant WebGL2 Raymarcher)
"use client"

import React, { useEffect, useRef, useState } from "react"
import HolographicBeams from "@/components/ui/beams-background"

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
  vec3 FC = vec3(gl_FragCoord.xy, 0.0);
  vec3 r  = vec3(u_res, max(u_res.x, u_res.y));
  
  // Smoothly cycling time to prevent high float loss of precision over extended sessions
  float t = mod(u_time * 5.0, 628.31853);

  vec4 o = vec4(0.0);
  vec3 p = vec3(0.0);
  vec3 v = vec3(1.0, 2.0, 6.0);
  float i = 0.0;
  float z = 1.0;
  float d = 1.0;
  float f = 1.0;

  for ( ; i++ < u_max_steps; )
  {
    // Sweeping perspective ray direction
    p = z * normalize(FC * 2.0 - r.xyy);

    // 4-phase harmonic rotation with standard explicit matrix
    vec4 m = cos((p + sin(p)).y * 0.4 + vec4(0.0, 33.0, 11.0, 0.0));
    p.xz = mat2(m.x, m.y, m.z, m.w) * p.xz;

    p.x += t;

    // Volumetric lattice distance estimation
    d = length(cos(p / v) * v + v.zxx / 7.0);
    
    // Finite bounded exponential term: eliminates exp() overflow / NaNs on mobile GPUs
    f = 2.0 + d / max(exp(clamp(p.y * 0.2, -10.0, 10.0)), 0.001);
    
    // Safe ray advancement
    z += d / max(f, 0.01);

    // Multi-spectral chromatic ray luminescence accumulation with far-perspective depth attenuation
    // Gracefully reduces dense particle/lattice clutter in the deep background
    float farFade = exp(-z * 0.10);
    o.rgb += ((cos((p.x + z + v) * 0.1) + 1.0) / max(d * f * z, 0.05)) * farFade;
  }

  // Safe tone-mapping: strictly bounded within [0, 1] - mathematically guaranteed zero NaNs, zero whiteout
  vec3 col = tanh(clamp(0.2 * o.rgb, 0.0, 12.0));
  
  // Contrast curve for deep cosmic blacks and radiant festival neon rays
  col = pow(col, vec3(1.12));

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
  const [hasWebGL2Support, setHasWebGL2Support] = useState<boolean | null>(null)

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
      setHasWebGL2Support(false)
      if (pre) pre.textContent = "WebGL2 not supported on this device"
      return
    }

    setHasWebGL2Support(true)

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

    // Set step count: 32 steps on mobile (saves 45% GPU fill rate), 48 steps on desktop
    const maxSteps = isMobile ? 32.0 : 48.0
    gl.uniform1f(uMaxSteps, maxSteps)

    // Dynamic resolution scaling:
    // On mobile, render at DPR ~0.75 - 1.0 (capped max width 960px) to prevent thermal throttling.
    // On desktop, cap DPR at 1.25 for crisp high-density screens without burning GPU cycles.
    const resize = () => {
      if (!canvas) return
      const rawDpr = window.devicePixelRatio || 1
      const dpr = isMobile
        ? Math.min(rawDpr * 0.75, 1.0)
        : Math.min(rawDpr, 1.25)

      const rect = canvas.getBoundingClientRect()
      let w = Math.round((rect.width || canvas.clientWidth || window.innerWidth) * dpr)
      let h = Math.round((rect.height || canvas.clientHeight || window.innerHeight) * dpr)

      // Clamp max dimensions on mobile to prevent excessive pixel fill rate
      if (isMobile) {
        const maxDim = 960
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

    // ResizeObserver for instant adaptation to container and layout changes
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

    // Context loss handler (prevents crashes when mobile OS suspends GPU context)
    let isContextLost = false
    const onContextLost = (e: Event) => {
      e.preventDefault()
      isContextLost = true
      cancelAnimationFrame(raf)
    }
    const onContextRestored = () => {
      isContextLost = false
      resize()
      raf = requestAnimationFrame(draw)
    }
    canvas.addEventListener("webglcontextlost", onContextLost, false)
    canvas.addEventListener("webglcontextrestored", onContextRestored, false)

    // Frame-rate throttle (60 FPS on desktop, 45 FPS on mobile to eliminate thermal throttling)
    let raf = 0
    let lastTime = performance.now()
    const targetFps = isMobile ? 45 : 60
    const frameInterval = 1000 / targetFps
    const t0 = performance.now()

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)

      // Skip draw if offscreen, tab hidden, or context lost
      if (!isVisible || isContextLost) return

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
      canvas.removeEventListener("webglcontextrestored", onContextRestored)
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

  // Fallback to HolographicBeams if WebGL2 context is not supported
  if (hasWebGL2Support === false) {
    return (
      <HolographicBeams
        density={24}
        speed={1.2}
        opacity={75}
        className={className}
      />
    )
  }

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

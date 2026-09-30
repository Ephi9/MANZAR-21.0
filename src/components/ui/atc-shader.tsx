// ShaderDemo_ATC.tsx (High-Resolution & Color-Accurate WebGL2 Raymarcher)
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

// Robust tanh fallback
float tanh1(float x){ float e = exp(2.0 * x); return (e - 1.0) / (e + 1.0); }
vec4 tanh4(vec4 v){ return vec4(tanh1(v.x), tanh1(v.y), tanh1(v.z), tanh1(v.w)); }

void main(){
  vec3 FC = vec3(gl_FragCoord.xy, 0.0);
  vec3 r  = vec3(u_res, max(u_res.x, u_res.y));
  float t = u_time;

  vec4 o = vec4(0.0);

  vec3 p = vec3(0.0);
  vec3 v = vec3(1.0, 2.0, 6.0);
  float i = 0.0, z = 1.0, d = 1.0, f = 1.0;

  for ( ; i++ < 5e1;
        o.rgb += (cos((p.x + z + v) * 0.1) + 1.0) / d / f / z )
  {
    p = z * normalize(FC * 2.0 - r.xyy);

    vec4 m = cos((p + sin(p)).y * 0.4 + vec4(0.0, 33.0, 11.0, 0.0));
    p.xz = mat2(m) * p.xz;

    p.x += t / 0.2;

    z += ( d = length(cos(p / v) * v + v.zxx / 7.0) /
           ( f = 2.0 + d / exp(p.y * 0.2) ) );
  }

  o = tanh4(0.2 * o);
  o.a = 1.0;
  fragColor = o;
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

    // Opaque canvas with hardware acceleration for high-contrast colors and zero alpha-blending banding
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: true,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: "high-performance",
    })

    if (!gl) {
      if (pre) pre.textContent = "WebGL2 not available"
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

    // Full physical resolution matching screen density (Retina/4K)
    const resize = () => {
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      const rect = canvas.getBoundingClientRect()
      const w = Math.round((rect.width || canvas.clientWidth || window.innerWidth) * dpr)
      const h = Math.round((rect.height || canvas.clientHeight || window.innerHeight) * dpr)
      if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }

    // Use ResizeObserver for instant adaptation to container and layout changes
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

    let raf = 0
    const t0 = performance.now()
    const draw = () => {
      const t = (performance.now() - t0) / 1000
      gl.uniform1f(uTime, t)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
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
          height: typeof defaultHeight === "number" ? `${defaultHeight}px` : defaultHeight,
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

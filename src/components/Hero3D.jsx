import { useEffect, useRef } from 'react'

export default function Hero3D() {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) return

    // ── Resize ──
    const resize = () => {
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    // ── Mouse ──
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width)  * 2 - 1,
        y: -((e.clientY - rect.top)  / rect.height) * 2 + 1,
      }
    }
    canvas.addEventListener('mousemove', onMove)

    // ── Shaders ──
    const vert = `
      attribute vec3 aPos;
      attribute float aSize;
      uniform float uTime;
      uniform vec2  uMouse;
      uniform mat4  uMVP;
      varying float vAlpha;
      void main() {
        vec3 pos = aPos;
        float d = length(pos.xy - uMouse * 1.5);
        pos.z += sin(uTime * 1.2 + d * 3.0) * 0.15;
        pos.xy += uMouse * 0.08 * (1.0 - d * 0.3);
        gl_Position  = uMVP * vec4(pos, 1.0);
        gl_PointSize = aSize * (1.0 + 0.4 * sin(uTime * 2.0 + aPos.x * 5.0));
        vAlpha = 0.4 + 0.4 * sin(uTime + aPos.y * 4.0);
      }
    `
    const frag = `
      precision mediump float;
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float r = length(uv);
        if (r > 0.5) discard;
        float glow = 1.0 - smoothstep(0.0, 0.5, r);
        gl_FragColor = vec4(uColor, vAlpha * glow);
      }
    `

    const compile = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src); gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, compile(gl.VERTEX_SHADER,   vert))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    // ── Geometry: sphere of points ──
    const N = 600
    const positions = new Float32Array(N * 3)
    const sizes     = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const phi   = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      const r     = 0.6 + Math.random() * 0.4
      positions[i*3]   = r * Math.sin(phi) * Math.cos(theta)
      positions[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i*3+2] = r * Math.cos(phi)
      sizes[i] = 1.5 + Math.random() * 3
    }

    // ── Buffers ──
    const posBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0)

    const sizeBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf)
    gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW)
    const aSize = gl.getAttribLocation(prog, 'aSize')
    gl.enableVertexAttribArray(aSize)
    gl.vertexAttribPointer(aSize, 1, gl.FLOAT, false, 0, 0)

    const uTime  = gl.getUniformLocation(prog, 'uTime')
    const uMouse = gl.getUniformLocation(prog, 'uMouse')
    const uMVP   = gl.getUniformLocation(prog, 'uMVP')
    const uColor = gl.getUniformLocation(prog, 'uColor')

    // ── MVP helpers ──
    const mat4 = {
      identity: () => new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]),
      rotY: (a) => {
        const c=Math.cos(a), s=Math.sin(a)
        return new Float32Array([c,0,s,0, 0,1,0,0, -s,0,c,0, 0,0,0,1])
      },
      rotX: (a) => {
        const c=Math.cos(a), s=Math.sin(a)
        return new Float32Array([1,0,0,0, 0,c,-s,0, 0,s,c,0, 0,0,0,1])
      },
      mul: (a, b) => {
        const r = new Float32Array(16)
        for (let i=0;i<4;i++) for (let j=0;j<4;j++)
          for (let k=0;k<4;k++) r[i*4+j] += a[i*4+k]*b[k*4+j]
        return r
      },
      perspective: (fov, asp, n, f) => {
        const t = Math.tan(fov/2)
        return new Float32Array([
          1/(asp*t),0,0,0,
          0,1/t,0,0,
          0,0,-(f+n)/(f-n),-1,
          0,0,-2*f*n/(f-n),0
        ])
      },
      translate: (x,y,z) => new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1])
    }

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
    gl.clearColor(0, 0, 0, 0)

    let t0 = performance.now()

    const draw = (now) => {
      animRef.current = requestAnimationFrame(draw)
      const t = (now - t0) / 1000
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

      const asp = canvas.width / canvas.height
      const proj = mat4.perspective(Math.PI/4, asp, 0.1, 100)
      const view = mat4.translate(0, 0, -2.8)
      const rotY = mat4.rotY(t * 0.25 + mouseRef.current.x * 0.5)
      const rotX = mat4.rotX(mouseRef.current.y * 0.3)
      const mvp  = mat4.mul(mat4.mul(mat4.mul(proj, view), rotY), rotX)

      gl.uniformMatrix4fv(uMVP, false, mvp)
      gl.uniform1f(uTime, t)
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y)

      // Cyan layer
      gl.uniform3f(uColor, 0, 0.96, 1)
      gl.drawArrays(gl.POINTS, 0, Math.floor(N * 0.6))

      // Green accent layer
      gl.uniform3f(uColor, 0, 1, 0.53)
      gl.drawArrays(gl.POINTS, Math.floor(N*0.6), Math.floor(N*0.25))

      // Purple accent
      gl.uniform3f(uColor, 0.75, 0, 1)
      gl.drawArrays(gl.POINTS, Math.floor(N*0.85), N - Math.floor(N*0.85))
    }
    animRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="hero3d-canvas"
      style={{ width: '100%', height: '100%' }}
    />
  )
}

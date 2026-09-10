import { useEffect, useRef } from 'react'
import { Color, Mesh, Program, Renderer, Triangle } from 'ogl'
import './Threads.css'

const vertexShader = `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`

const fragmentShader = `
precision highp float;
uniform float iTime;
uniform vec3 iResolution;
uniform vec3 uColor;
uniform float uAmplitude;
uniform float uDistance;
uniform vec2 uMouse;
#define PI 3.1415926538
const int u_line_count = 40;
const float u_line_width = 7.0;
const float u_line_blur = 10.0;

float Perlin2D(vec2 P) {
  vec2 Pi = floor(P);
  vec4 Pf = P.xyxy - vec4(Pi, Pi + 1.0);
  vec4 Pt = vec4(Pi.xy, Pi.xy + 1.0);
  Pt = Pt - floor(Pt * (1.0 / 71.0)) * 71.0 + vec2(26.0, 161.0).xyxy;
  Pt *= Pt;
  Pt = Pt.xzxz * Pt.yyww;
  vec4 hashX = fract(Pt * (1.0 / 951.135664));
  vec4 hashY = fract(Pt * (1.0 / 642.949883));
  vec4 gradX = hashX - 0.49999;
  vec4 gradY = hashY - 0.49999;
  vec4 gradients = inversesqrt(gradX * gradX + gradY * gradY) * (gradX * Pf.xzxz + gradY * Pf.yyww) * 1.4142135623730950;
  vec2 blend = Pf.xy * Pf.xy * Pf.xy * (Pf.xy * (Pf.xy * 6.0 - 15.0) + 10.0);
  vec4 blend2 = vec4(blend, vec2(1.0 - blend));
  return dot(gradients, blend2.zxzx * blend2.wwyy);
}

float pixel(float count, vec2 resolution) {
  return (1.0 / max(resolution.x, resolution.y)) * count;
}

float lineFn(vec2 st, float width, float perc, vec2 mouse, float time) {
  float splitPoint = 0.1 + perc * 0.4;
  float amplitudeNormal = smoothstep(splitPoint, 0.7, st.x);
  float finalAmplitude = amplitudeNormal * 0.5 * uAmplitude * (1.0 + (mouse.y - 0.5) * 0.2);
  float timeScaled = time / 10.0 + (mouse.x - 0.5);
  float blur = smoothstep(splitPoint, splitPoint + 0.05, st.x) * perc;
  float xNoise = mix(
    Perlin2D(vec2(timeScaled, st.x + perc) * 2.5),
    Perlin2D(vec2(timeScaled, st.x + timeScaled) * 3.5) / 1.5,
    st.x * 0.3
  );
  float y = 0.5 + (perc - 0.5) * uDistance + xNoise / 2.0 * finalAmplitude;
  float lineStart = smoothstep(y + width / 2.0 + u_line_blur * pixel(1.0, iResolution.xy) * blur, y, st.y);
  float lineEnd = smoothstep(y, y - width / 2.0 - u_line_blur * pixel(1.0, iResolution.xy) * blur, st.y);
  return clamp((lineStart - lineEnd) * (1.0 - smoothstep(0.0, 1.0, pow(perc, 0.3))), 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / iResolution.xy;
  float lineStrength = 1.0;
  for (int i = 0; i < u_line_count; i++) {
    float p = float(i) / float(u_line_count);
    lineStrength *= 1.0 - lineFn(uv, u_line_width * pixel(1.0, iResolution.xy) * (1.0 - p), p, uMouse, iTime);
  }
  float colorValue = 1.0 - lineStrength;
  gl_FragColor = vec4(uColor * colorValue, colorValue);
}`

const Threads = ({ color = [0.23, 0.51, 0.96], amplitude = 1, distance = 0, enableMouseInteraction = false, ...rest }) => {
  const containerRef = useRef(null)
  const animationFrameRef = useRef(0)
  const propsRef = useRef({ color, amplitude, distance, enableMouseInteraction })
  propsRef.current = { color, amplitude, distance, enableMouseInteraction }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const renderer = new Renderer({ alpha: true })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    container.appendChild(gl.canvas)

    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        iTime: { value: 0 },
        iResolution: { value: new Color(1, 1, 1) },
        uColor: { value: new Color(...propsRef.current.color) },
        uAmplitude: { value: propsRef.current.amplitude },
        uDistance: { value: propsRef.current.distance },
        uMouse: { value: new Float32Array([0.5, 0.5]) }
      }
    })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

    const resize = () => {
      const { clientWidth, clientHeight } = container
      const baseDpr = Math.min(window.devicePixelRatio || 1, 2)
      const longestSide = Math.max(clientWidth, clientHeight) * baseDpr
      renderer.dpr = longestSide > 1920 ? (baseDpr * 1920) / longestSide : baseDpr
      renderer.setSize(clientWidth, clientHeight)
      program.uniforms.iResolution.value.r = gl.canvas.width
      program.uniforms.iResolution.value.g = gl.canvas.height
      program.uniforms.iResolution.value.b = gl.canvas.width / gl.canvas.height
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    window.addEventListener('resize', resize)
    resize()

    const currentMouse = [0.5, 0.5]
    let targetMouse = [0.5, 0.5]
    const handleMouseMove = event => {
      const rect = container.getBoundingClientRect()
      targetMouse = [(event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height]
    }
    const handleMouseLeave = () => { targetMouse = [0.5, 0.5] }
    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mouseleave', handleMouseLeave)

    let isVisible = true
    const intersectionObserver = new IntersectionObserver(entries => { isVisible = entries[0].isIntersecting })
    intersectionObserver.observe(container)

    const update = time => {
      animationFrameRef.current = requestAnimationFrame(update)
      if (!isVisible || document.hidden) return
      const currentProps = propsRef.current
      program.uniforms.uColor.value.set(...currentProps.color)
      program.uniforms.uAmplitude.value = currentProps.amplitude
      program.uniforms.uDistance.value = currentProps.distance
      if (currentProps.enableMouseInteraction) {
        currentMouse[0] += 0.05 * (targetMouse[0] - currentMouse[0])
        currentMouse[1] += 0.05 * (targetMouse[1] - currentMouse[1])
      } else {
        currentMouse[0] = 0.5
        currentMouse[1] = 0.5
      }
      program.uniforms.uMouse.value[0] = currentMouse[0]
      program.uniforms.uMouse.value[1] = currentMouse[1]
      program.uniforms.iTime.value = time * 0.001
      renderer.render({ scene: mesh })
    }
    animationFrameRef.current = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(animationFrameRef.current)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('resize', resize)
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mouseleave', handleMouseLeave)
      if (container.contains(gl.canvas)) container.removeChild(gl.canvas)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return <div ref={containerRef} className="threads-container" {...rest} />
}

export default Threads

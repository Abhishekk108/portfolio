import { useEffect, useRef } from 'react'
import './SplashCursor.css'

const COLORS = [
  [29, 78, 216],
  [37, 99, 235],
  [30, 64, 175]
]

export default function SplashCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const splashes = []
    let animationFrame
    let lastPoint = null

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * ratio
      canvas.height = window.innerHeight * ratio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const addSplash = (x, y, force = 1) => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      splashes.push({
        x,
        y,
        radius: 8 + Math.random() * 14,
        alpha: 0.38 * force,
        growth: 0.7 + Math.random() * 1.2,
        color
      })
    }

    const handlePointerMove = event => {
      const point = { x: event.clientX, y: event.clientY }
      if (!lastPoint) {
        lastPoint = point
        return
      }

      const distance = Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y)
      if (distance > 8) {
        addSplash(point.x, point.y, Math.min(distance / 35, 1.5))
        lastPoint = point
      }
    }

    const handlePointerDown = event => addSplash(event.clientX, event.clientY, 2)

    const animate = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let index = splashes.length - 1; index >= 0; index -= 1) {
        const splash = splashes[index]
        splash.radius += splash.growth
        splash.alpha *= 0.955
        const gradient = context.createRadialGradient(
          splash.x,
          splash.y,
          0,
          splash.x,
          splash.y,
          splash.radius
        )
        const [red, green, blue] = splash.color
        gradient.addColorStop(0, `rgba(${red}, ${green}, ${blue}, ${splash.alpha})`)
        gradient.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`)
        context.fillStyle = gradient
        context.beginPath()
        context.arc(splash.x, splash.y, splash.radius, 0, Math.PI * 2)
        context.fill()

        if (splash.alpha < 0.01) splashes.splice(index, 1)
      }
      animationFrame = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerdown', handlePointerDown)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  return <canvas ref={canvasRef} className="splash-cursor" aria-hidden="true" />
}

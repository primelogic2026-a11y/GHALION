import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../lib/hooks'

/**
 * Canvas starfield with a faint Milky Way band and occasional shooting stars.
 * Pauses itself when scrolled out of view so it costs nothing off-screen.
 */
export default function Starfield({ density = 0.00016, className = '', shooting = true }) {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf = 0
    let running = true
    let stars = []
    let shots = []
    let w = 0
    let h = 0

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const seed = () => {
      const rect = canvas.getBoundingClientRect()
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.round(w * h * density)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.25 + 0.25,
        a: Math.random() * 0.6 + 0.25,
        tw: Math.random() * 0.015 + 0.004,
        p: Math.random() * Math.PI * 2,
      }))
    }

    const drawBand = () => {
      // Soft diagonal Milky Way wash
      const g = ctx.createLinearGradient(0, h * 0.1, w, h * 0.85)
      g.addColorStop(0, 'rgba(255,255,255,0)')
      g.addColorStop(0.42, 'rgba(197,182,220,0.055)')
      g.addColorStop(0.55, 'rgba(228,214,190,0.075)')
      g.addColorStop(0.68, 'rgba(180,175,210,0.045)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }

    const spawnShot = () => {
      if (!shooting || Math.random() > 0.004) return
      shots.push({
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.5,
        len: 80 + Math.random() * 130,
        vx: 3.4 + Math.random() * 2.4,
        vy: 1.1 + Math.random() * 0.9,
        life: 1,
      })
    }

    const frame = (t) => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      drawBand()

      for (const s of stars) {
        const a = s.a + Math.sin(t * s.tw + s.p) * 0.28
        ctx.globalAlpha = Math.max(0.04, Math.min(1, a))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = s.r > 1.05 ? '#fff6e2' : '#ffffff'
        ctx.fill()
      }
      ctx.globalAlpha = 1

      spawnShot()
      shots = shots.filter((sh) => sh.life > 0)
      for (const sh of shots) {
        const g = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * (sh.vy / sh.vx))
        g.addColorStop(0, `rgba(255,246,226,${0.85 * sh.life})`)
        g.addColorStop(1, 'rgba(255,246,226,0)')
        ctx.strokeStyle = g
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(sh.x, sh.y)
        ctx.lineTo(sh.x - sh.len, sh.y - sh.len * (sh.vy / sh.vx))
        ctx.stroke()
        sh.x += sh.vx
        sh.y += sh.vy
        sh.life -= 0.012
      }

      raf = requestAnimationFrame(frame)
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h)
      drawBand()
      for (const s of stars) {
        ctx.globalAlpha = s.a
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = '#ffffff'
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    seed()
    if (reduced) {
      drawStatic()
    } else {
      raf = requestAnimationFrame(frame)
    }

    const ro = new ResizeObserver(() => {
      seed()
      if (reduced) drawStatic()
    })
    ro.observe(canvas)

    // Pause when off-screen
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return
        if (entry.isIntersecting && !running) {
          running = true
          raf = requestAnimationFrame(frame)
        } else if (!entry.isIntersecting && running) {
          running = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [density, reduced, shooting])

  return <canvas ref={canvasRef} className={`h-full w-full ${className}`} aria-hidden="true" />
}

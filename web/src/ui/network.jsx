'use client'

import { useEffect, useRef } from 'react'

export function Network() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    if (!context) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let points = []
    let frame = 0
    let visible = false
    let lastFrame = 0
    let pointer

    function shouldAnimate() {
      return visible && !motion.matches && !document.hidden &&
        !document.documentElement.hasAttribute('data-minld-intro')
    }

    function draw() {
      context.clearRect(0, 0, width, height)
      const light = document.documentElement.dataset.theme === 'light'
      const moving = shouldAnimate()
      const color = light ? '24,24,27' : '229,229,229'
      for (const point of points) {
        if (moving) {
          point.x = (point.x + point.vx + width) % width
          point.y = (point.y + point.vy + height) % height
        }
        context.fillStyle = `rgba(${color},0.26)`
        context.beginPath()
        context.arc(point.x, point.y, 1.4, 0, Math.PI * 2)
        context.fill()
      }
      for (let i = 0; i < points.length; i++) {
        const a = points[i]
        for (let j = i + 1; j < points.length; j++) connect(a, points[j], 112, 0.19)
        if (pointer) connect(a, pointer, 145, 0.32)
      }

      function connect(a, b, radius, alpha) {
        const dx = a.x - b.x
        const dy = a.y - b.y
        const distanceSq = dx * dx + dy * dy
        if (distanceSq > radius * radius) return
        context.strokeStyle = `rgba(${color},${(1 - Math.sqrt(distanceSq) / radius) * alpha})`
        context.beginPath()
        context.moveTo(a.x, a.y)
        context.lineTo(b.x, b.y)
        context.stroke()
      }
    }

    function tick(time) {
      frame = 0
      if (time - lastFrame >= 1000 / 30) {
        draw()
        lastFrame = time
      }
      if (shouldAnimate()) frame = requestAnimationFrame(tick)
    }

    function update() {
      cancelAnimationFrame(frame)
      frame = 0
      draw()
      if (shouldAnimate()) frame = requestAnimationFrame(tick)
    }

    function resize() {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      if (!width || !height) return
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(60, Math.max(18, Math.round(width * height / 17000)))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.64,
        vy: (Math.random() - 0.5) * 0.64,
      }))
      update()
    }

    const section = canvas.parentElement
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const sizeObserver = new ResizeObserver(resize)
    const introObserver = new MutationObserver(update)
    observer.observe(canvas)
    sizeObserver.observe(canvas)
    introObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-minld-intro'] })

    function move(event) {
      if (motion.matches || event.pointerType === 'touch') return
      const { left, top } = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - left, y: event.clientY - top }
    }
    function leave() { pointer = null }

    section.addEventListener('pointermove', move, { passive: true })
    section.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', update)
    window.addEventListener('portfolio-preferences', update)
    motion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      sizeObserver.disconnect()
      introObserver.disconnect()
      cancelAnimationFrame(frame)
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('portfolio-preferences', update)
      motion.removeEventListener('change', update)
    }
  }, [])
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}

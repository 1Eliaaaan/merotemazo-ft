
import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    class MusicNote {
      x: number
      y: number
      size: number
      speedY: number
      opacity: number
      rotation: number
      rotationSpeed: number
      type: string

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = canvas.height + 50
        this.size = Math.random() * 20 + 15
        this.speedY = -(Math.random() * 0.8 + 0.3)
        this.opacity = Math.random() * 0.4 + 0.2
        this.rotation = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() - 0.5) * 0.02
        // Different musical note symbols
        this.type = ["♪", "♫", "♬", "♩"][Math.floor(Math.random() * 4)]
      }

      update() {
        this.y += this.speedY
        this.rotation += this.rotationSpeed

        // Reset when note goes off screen
        if (this.y < -50) {
          this.y = canvas.height + 50
          this.x = Math.random() * canvas.width
        }
      }

      draw() {
        if (!ctx) return
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.font = `${this.size}px Arial`
        ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(this.type, 0, 0)
        ctx.restore()
      }
    }

    class SoundWave {
      x: number
      y: number
      radius: number
      maxRadius: number
      opacity: number
      speed: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.radius = 0
        this.maxRadius = Math.random() * 100 + 50
        this.opacity = 0.3
        this.speed = Math.random() * 0.5 + 0.3
      }

      update() {
        this.radius += this.speed
        this.opacity = (1 - this.radius / this.maxRadius) * 0.3

        if (this.radius > this.maxRadius) {
          this.radius = 0
          this.x = Math.random() * canvas.width
          this.y = Math.random() * canvas.height
        }
      }

      draw() {
        if (!ctx) return
        ctx.strokeStyle = `rgba(168, 85, 247, ${this.opacity})`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    // Create music notes and sound waves
    const musicNotes: MusicNote[] = []
    const soundWaves: SoundWave[] = []
    const noteCount = 25
    const waveCount = 5

    for (let i = 0; i < noteCount; i++) {
      const note = new MusicNote()
      note.y = Math.random() * canvas.height // Distribute initially
      musicNotes.push(note)
    }

    for (let i = 0; i < waveCount; i++) {
      soundWaves.push(new SoundWave())
    }

    // Animation loop
    let animationFrameId: number

    const animate = () => {
      ctx.fillStyle = "rgba(26, 11, 46, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      soundWaves.forEach((wave) => {
        wave.update()
        wave.draw()
      })

      musicNotes.forEach((note) => {
        note.update()
        note.draw()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}

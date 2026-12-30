import { neuroNoiseFragmentShader } from '@paper-design/shaders'
import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'

/*
 * Neuro Noise, do Paper Shaders (Apache-2.0, ver LICENCA.txt), nas cores da marca.
 * Só o GLSL vem da biblioteca: o componente dela injeta uma tag <style>, que a CSP do site bloqueia.
 */
const vertexShader = `#version 300 es
uniform vec2 u_size;
out vec2 v_patternUV;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2. - 1.;
  v_patternUV = p * u_size * .005;
  gl_Position = vec4(p, 0., 1.);
}`

const fragmentShader = neuroNoiseFragmentShader.replace('precision mediump float;', 'precision highp float;')

const colors = {
  u_colorFront: [0.604, 0.49, 0.941, 1],
  u_colorMid: [0.541, 0.333, 1, 1],
  u_colorBack: [0.039, 0.024, 0.078, 1],
} as const

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

interface NeuroNoiseProps {
  /** Texto do botão: pausar e continuar. */
  labels?: readonly [string, string]
}

/**
 * Fundo da abertura. Para quando sai da tela, quando a aba fica escondida e pelo botão de pausa.
 * Com redução de movimento, desenha um quadro só. Sem WebGL 2, fica a cor de fundo do bloco em volta.
 */
export function NeuroNoise({ labels = ['Pausar a animação do fundo', 'Continuar a animação do fundo'] }: NeuroNoiseProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const playing = useRef(true)
  const wake = useRef(() => {})
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const element = canvas.current
    const gl = element?.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!element || !gl) return

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch = matchMedia('(pointer: coarse)').matches
    // No celular, metade dos quadros e menos pixels: poupa bateria sem mudar o desenho.
    const interval = touch ? 1000 / 31 : 0
    const density = Math.min(devicePixelRatio, touch ? 1.25 : 1.5)
    let time: WebGLUniformLocation | null = null
    let size: WebGLUniformLocation | null = null
    let ready = false
    let visible = true
    let frame = 0
    let last = 0
    let seconds = 8

    const setup = () => {
      const program = createProgram(gl)
      ready = program !== null
      if (!program) return
      gl.useProgram(program)
      for (const [name, value] of Object.entries(colors)) gl.uniform4fv(gl.getUniformLocation(program, name), value)
      gl.uniform1f(gl.getUniformLocation(program, 'u_brightness'), 0.05)
      gl.uniform1f(gl.getUniformLocation(program, 'u_contrast'), 0.3)
      time = gl.getUniformLocation(program, 'u_time')
      size = gl.getUniformLocation(program, 'u_size')
    }
    const draw = () => {
      if (!ready) return
      gl.viewport(0, 0, element.width, element.height)
      gl.uniform2f(size, element.clientWidth, element.clientHeight)
      gl.uniform1f(time, seconds)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const canPlay = () => ready && !still && visible && playing.current && !document.hidden
    const step = (now: number) => {
      frame = canPlay() ? requestAnimationFrame(step) : 0
      if (now - last < interval) return
      seconds += Math.min(0.1, Math.max(0, now - last) / 1000)
      last = now
      draw()
    }
    const start = () => {
      if (frame || !canPlay()) return
      last = performance.now()
      frame = requestAnimationFrame(step)
    }
    wake.current = start

    setup()
    const resize = new ResizeObserver(() => {
      element.width = Math.round(element.clientWidth * density)
      element.height = Math.round(element.clientHeight * density)
      draw()
    })
    resize.observe(element)
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })
    seen.observe(element)
    // O sistema pode tomar a placa de vídeo de volta; sem isto a abertura ficaria preta.
    const lose = (event: Event) => {
      event.preventDefault()
      ready = false
    }
    const restore = () => {
      setup()
      draw()
      start()
    }
    element.addEventListener('webglcontextlost', lose)
    element.addEventListener('webglcontextrestored', restore)
    document.addEventListener('visibilitychange', start)

    return () => {
      resize.disconnect()
      seen.disconnect()
      element.removeEventListener('webglcontextlost', lose)
      element.removeEventListener('webglcontextrestored', restore)
      document.removeEventListener('visibilitychange', start)
      cancelAnimationFrame(frame)
    }
  }, [])

  const toggle = () => {
    playing.current = paused
    setPaused(!paused)
    wake.current()
  }

  return (
    <>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <div aria-hidden className="veu absolute inset-0" />
      <Button
        variant="ghost"
        size="icon"
        onClick={toggle}
        aria-label={labels[Number(paused)]}
        className="absolute right-4 bottom-4 z-10 motion-reduce:hidden"
      >
        {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
      </Button>
    </>
  )
}

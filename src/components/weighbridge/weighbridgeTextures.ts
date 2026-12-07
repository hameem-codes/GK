import * as THREE from 'three'

export function createSilverDeckTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#adb4bc'
  ctx.fillRect(0, 0, size, size)

  // Subtle brushed steel grain + micro anti-skid stipple
  for (let i = 0; i < 2400; i++) {
    const x = (i * 79) % size
    const y = (i * 43) % size
    const shade = 160 + ((i * 17) % 34)
    ctx.fillStyle = `rgb(${shade},${shade + 4},${shade + 9})`
    ctx.fillRect(x, y, 4, 1)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(6, 3)
  return tex
}

export function createConcreteSurfaceTexture(withGrooves = false) {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#b9b1a7'
  ctx.fillRect(0, 0, size, size)

  for (let i = 0; i < 4000; i++) {
    const x = (i * 97) % size
    const y = (i * 53) % size
    const d = ((i * 31) % 28) - 14
    ctx.fillStyle = `rgb(${184 + d},${176 + d},${166 + d})`
    ctx.fillRect(x, y, (i % 3) + 1, (i % 2) + 1)
  }

  if (withGrooves) {
    ctx.fillStyle = 'rgba(72, 66, 60, 0.32)'
    for (let y = 12; y < size; y += 22) {
      ctx.fillRect(0, y, size, 3)
    }
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  return tex
}

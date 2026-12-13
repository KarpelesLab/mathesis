// Smooth escape-time coloring. A radius of 2 is an escape threshold for
// this family since |c| stays below 1. The remaining pixels are undecided.
const stops = [
  [8, 18, 36],
  [27, 48, 90],
  [43, 90, 135],
  [34, 169, 174],
  [123, 235, 218],
  [255, 240, 193],
  [255, 155, 98],
  [211, 86, 105],
  [87, 46, 109],
  [29, 37, 74],
  [8, 18, 36],
]
const palette = new Uint8ClampedArray(3 * 1024)
for (let i = 0; i < 1024; i++) {
  const u = (i / 1024) * (stops.length - 1)
  const k = Math.floor(u)
  for (let j = 0; j < 3; j++) palette[3 * i + j] = stops[k][j] + (u - k) * (stops[k + 1][j] - stops[k][j])
}

export function renderJulia(
  canvas: HTMLCanvasElement,
  shift: number,
  cx: number,
  cy: number,
  span: number,
  quality: number,
) {
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) return
  const w = (canvas.width = quality),
    h = (canvas.height = Math.round((quality * 5) / 6))
  const img = ctx.createImageData(w, h)
  const limit = quality < 500 ? 65 : 180
  const re = -0.8 * shift,
    im = 0.156 * shift
  for (let y = 0, k = 0; y < h; y++) {
    for (let x = 0; x < w; x++, k += 4) {
      let a = cx + ((x + 0.5 - w / 2) * span) / w,
        b = cy + ((h / 2 - y - 0.5) * span) / w
      let n = 0
      while (n < limit && a * a + b * b <= 4) {
        const aa = a * a - b * b + re
        b = 2 * a * b + im
        a = aa
        n++
      }
      if (n === limit) {
        img.data[k] = 6
        img.data[k + 1] = 12
        img.data[k + 2] = 23
      } else {
        const step = n + 1 - Math.log2(Math.log(Math.hypot(a, b)))
        const index = 3 * (Math.floor(1024 * (1 - Math.exp(-0.058 * Math.max(0, step)) + 0.005 * step)) & 1023)
        img.data[k] = palette[index]
        img.data[k + 1] = palette[index + 1]
        img.data[k + 2] = palette[index + 2]
      }
      img.data[k + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}

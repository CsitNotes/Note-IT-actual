// Cover art for a subject, drawn from its code so each book looks the same on every visit.
// The pattern shows the subject family: blocks for computing, waves for maths and
// statistics, text lines for English, bars for the rest.

const WHITE = '#fff'
const YELLOW = '#fde047'

export function coverTone(code) {
  if (/^(CMP|PRJ|MIS)/.test(code)) return 'computing'
  if (/^(MTH|STT)/.test(code)) return 'maths'
  if (/^ENG/.test(code)) return 'english'
  return 'other'
}

const rect = (x, y, width, height, fill) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="2" fill="${fill}"/>`

export function coverArt(code) {
  const n = Number(code.replace(/\D/g, '')) || 7
  let seed = n * 7919 + code.charCodeAt(0)
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  const tone = coverTone(code)
  let shapes = ''

  if (tone === 'computing') {
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 7; x++) {
        const v = random()
        if (v > 0.42) shapes += rect(x * 14 + 2, y * 14 + 6, 10, 10, v > 0.9 ? YELLOW : WHITE)
      }
    }
  } else if (tone === 'maths') {
    const waves = 1 + (n % 3)
    for (let j = 0; j < 4; j++) {
      let path = ''
      for (let x = 0; x <= 96; x += 3) {
        const y = 40 + Math.sin((x / 96) * Math.PI * 2 * waves + j * 0.5) * (30 - j * 6)
        path += `${x ? 'L' : 'M'}${x + 2} ${y.toFixed(1)}`
      }
      shapes += `<path d="${path}" fill="none" stroke="${j ? WHITE : YELLOW}" stroke-width="2"/>`
    }
  } else if (tone === 'english') {
    for (let y = 0; y < 6; y++) {
      let x = 2
      while (x < 90) {
        const width = 8 + Math.floor(random() * 22)
        const marked = y === n % 6 && x === 2
        shapes += rect(x, y * 12 + 8, Math.min(width, 98 - x), 4, marked ? YELLOW : WHITE)
        x += width + 5
      }
    }
  } else {
    for (let i = 0; i < 7; i++) {
      const height = 14 + Math.floor(random() * 58)
      shapes += rect(i * 14 + 2, 74 - height, 10, height, i === n % 7 ? YELLOW : WHITE)
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">${shapes}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

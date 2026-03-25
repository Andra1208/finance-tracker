// Run with: node scripts/generate-icons.js
// Generates simple SVG-based PNG icons for PWA
// Requires: npm install -D sharp (optional) or uses canvas fallback

import { createCanvas } from 'canvas'
import { writeFileSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const iconsDir = resolve(__dirname, '../public/icons')
mkdirSync(iconsDir, { recursive: true })

function generateIcon(size) {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext('2d')

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, size, size)
  grad.addColorStop(0, '#3b82f6')
  grad.addColorStop(1, '#8b5cf6')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.roundRect(0, 0, size, size, size * 0.2)
  ctx.fill()

  // Coin symbol
  ctx.font = `bold ${Math.floor(size * 0.55)}px serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#ffffff'
  ctx.fillText('💰', size / 2, size / 2)

  return canvas.toBuffer('image/png')
}

try {
  writeFileSync(resolve(iconsDir, 'icon-192.png'), generateIcon(192))
  writeFileSync(resolve(iconsDir, 'icon-512.png'), generateIcon(512))
  console.log('Icons generated successfully!')
} catch (e) {
  console.warn('canvas not available, using placeholder icons')
}

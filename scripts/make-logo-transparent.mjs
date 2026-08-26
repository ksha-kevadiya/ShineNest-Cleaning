import sharp from 'sharp'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const input = join(__dirname, '../public/logo.png')
const output = join(__dirname, '../public/logo-transparent.png')

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

for (let i = 0; i < data.length; i += 4) {
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)

  // Remove black / near-black background while keeping dark greens (green channel stays higher)
  const isBlack = max <= 30 && max - min <= 15
  const isPureBlack = r <= 20 && g <= 20 && b <= 20

  if (isBlack || isPureBlack) {
    data[i + 3] = 0
  }
}

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toFile(output)

console.log('Created transparent logo:', output)

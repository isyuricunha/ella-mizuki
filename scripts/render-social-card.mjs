import { firefox } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const font = async (name) =>
  (await readFile(new URL('../apps/web/src/fonts/' + name, import.meta.url))).toString('base64')
const display = await font('anton-latin-400.woff2')
const serif = await font('instrument-serif-latin-400-italic.woff2')
const regular = await font('instrument-serif-latin-400.woff2')

// Warp and weft cross a single pinched fold. Geometry is fixed so re-renders
// preserve the composition, and every mark remains clear at social thumbnail size.
const warp = Array.from({ length: 58 }, (_, i) => {
  const t = i / 57
  const y = 36 + t * 516
  const d = `M ${765 + t * 250} -40 C ${1058 + t * 56} ${112 + t * 36}, ${724 - t * 48} ${210 + t * 92}, ${780 + t * 54} ${292 + t * 60} S ${1075 + t * 20} ${404 + t * 135}, 1250 ${y + 186}`
  return `<path d="${d}" stroke="${i % 9 === 0 ? '#e89a63' : '#bd784d'}" stroke-opacity="${0.42 + Math.sin(t * Math.PI) * 0.43}" stroke-width="${i % 9 === 0 ? 2.4 : 1.05}"/>`
}).join('')
const weft = Array.from({ length: 23 }, (_, i) => {
  const t = i / 22
  return `<path d="M 1250 ${48 + t * 175} C 1130 ${224 + t * 14} 936 ${314 - t * 90} 849 ${336 - t * 48} S 784 ${434 + t * 30} ${726 - t * 86} 670" stroke="#9f7c5f" stroke-opacity="${0.18 + 0.22 * t}" stroke-width="1"/>`
}).join('')

const browser = await firefox.launch()
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  })
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8">
  <style>
  @font-face{font-family:Anton;src:url(data:font/woff2;base64,${display}) format("woff2")}
  @font-face{font-family:Instrument;src:url(data:font/woff2;base64,${regular}) format("woff2")}
  @font-face{font-family:Instrument;font-style:italic;src:url(data:font/woff2;base64,${serif}) format("woff2")}
  *{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  body{position:relative;background:#0b0907;color:#ede4d8}
  .weave{position:absolute;inset:0;width:100%;height:100%}
  h1{position:absolute;left:76px;top:111px;margin:0;font-weight:400}
  .first{display:block;font:400 182px/.94 Anton,sans-serif}
  .last{display:block;margin:1px 0 0 82px;font:italic 111px/1 Instrument,Georgia,serif;color:#edae85}
  footer{position:absolute;left:80px;bottom:46px;font:400 27px/1 Instrument,Georgia,serif;color:#c9bfae}
  </style><svg class="weave" viewBox="0 0 1200 630" fill="none" aria-hidden="true">${weft}${warp}</svg>
  <h1><span class="first">Ella</span><span class="last">Mizuki</span></h1>
  <footer>ella.yuricunha.com</footer></html>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: new URL('../apps/web/public/og.png', import.meta.url).pathname })
} finally {
  await browser.close()
}

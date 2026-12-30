import type { Runtime } from '../runtime'
import type { Child } from '../model'

export function createGraphics(runtime: Runtime) {
  const { colors, drawAll, range } = runtime.surface
  const svgGraph = (body: string, name: string, h = 128, w = 320, cls = '') =>
    `<svg role="img" aria-label="${name}" class="uGraph ${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
  const words = (s: Child, x: number, y: number, anc = 'middle', fill = 'var(--muted)', size = 12) =>
    `<text x="${x}" y="${y}" font-family="IBM Plex Sans, sans-serif" font-size="${size}" text-anchor="${anc}" fill="${fill}">${s}</text>`
  const rect = (x: number, y: number, w: number, h: number, fill: string, r = 2, title = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}">${title ? '<title>' + title + '</title>' : ''}</rect>`
  const cir = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
  const svgPath = (d: string, stroke: string, w = 1.5, fill = 'none', other = '') =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${other}/>`
  const legend = (names: string[], cols = colors) =>
    `<div class="uLegend">${drawAll(names, (txt, i) => `<span><i style="background:${cols[i]}"></i>${txt}</span>`)}</div>`
  const baseGrid = (h = 103) =>
    drawAll(range(4), (i) =>
      svgPath('M4 ' + (5 + ((h - 5) * i) / 3) + 'H316', 'var(--line)', 0.9, 'none', 'stroke-dasharray="3 4"'),
    )
  return { svgPath, baseGrid, words, cir, svgGraph, rect, legend }
}

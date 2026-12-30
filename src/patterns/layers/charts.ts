import type { Runtime } from '../runtime'
import type { ChartOptions, Pool, Area } from '../model'
import { esc } from './surface'

export function createCharts(runtime: Runtime) {
  const { lastPoint, chartScale, xy, fixedRead, fixedWrite, colors, msg, drawAll, txt, bar, chip, range, c, products, listen, scope } = runtime.surface
  let resetCounter = 0
  function trendSVG(n: string, opts: ChartOptions = {}): string {
    const {
      start = 0,
      end = lastPoint,
      minutes = 60,
      threshold = 72,
      series = 'both',
      short = false,
      accent = 'var(--lineA)',
    } = opts
    const hi = short ? 65 : 100,
      fy = (v: number) => hi - (v * (hi - 6)) / chartScale,
      fx = (i: number) => 8 + ((i - start) * 304) / (end - start)
    const gid = 'fill' + n + '-' + ++resetCounter
    const one = (dist: readonly number[]) =>
      dist
        .slice(start, end + 1)
        .map((v, i) => (i ? 'L' : 'M') + xy(fx(start + i), fy(v)))
        .join(' ')
    const drawLine = (arr: readonly number[], cl: string, filled: boolean) => {
      const d = one(arr)
      return (
        (filled
          ? `<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${cl}" stop-opacity=".24"/><stop offset="100%" stop-color="${cl}" stop-opacity=".012"/></linearGradient></defs>` +
            runtime.graphics.svgPath(d + 'L312,' + hi + 'H8Z', 'none', 0, 'url(#' + gid + ')')
          : '') + runtime.graphics.svgPath(d, cl, short ? 2.7 : 2.45)
      )
    }
    let out = short ? '' : runtime.graphics.baseGrid(hi)
    if (series !== 'b') out += drawLine(fixedRead, accent, true)
    if (series !== 'a')
      out += drawLine(fixedWrite, series === 'b' && opts.accent ? accent : colors[1], series === 'b')
    if (n === 'Thresholds')
      out +=
        runtime.graphics.svgPath('M8 ' + fy(threshold) + 'H312', 'var(--badP)', 1.7, 'none', 'stroke-dasharray="5 4"') +
        runtime.graphics.words(threshold + 'k', 310, fy(threshold) - 4, 'end', 'var(--badP)')
    if (n === 'Annotations' && start <= 16 && end >= 16) {
      let x = fx(16)
      out +=
        runtime.graphics.svgPath('M' + x + ' 8V100', 'var(--lineD)', 1.5, 'none', 'stroke-dasharray="4 3"') +
        runtime.graphics.cir(x, fy(fixedRead[16]), 4, colors[3]) +
        runtime.graphics.words(msg("Picture"), Math.max(33, Math.min(x, 283)), 14, 'middle', colors[3])
    }
    if (!short)
      out += drawAll([start, (start + end) / 2, end], (v, i) => {
        let time = 840 - Math.round((minutes * (lastPoint - v)) / lastPoint)
        return runtime.graphics.words(
          String(Math.floor(time / 60)).padStart(2, '0') + ':' + String(time % 60).padStart(2, '0'),
          8 + 152 * i,
          121,
          ['start', 'middle', 'end'][i],
        )
      })
    out += `<rect class="brush" x="0" width="0" y="0" height="${hi}" fill="var(--lineA)" opacity=".18"/><g class="guide" visibility="hidden"><path d="M0 4V${hi}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle class="rDot" r="4" fill="${accent}" stroke="var(--paper)"/><circle class="wDot" r="4" fill="${series === 'b' && opts.accent ? accent : colors[1]}" stroke="var(--paper)"/></g>`
    return runtime.graphics.svgGraph(out, n, short ? 72 : 128, 320, 'interactivePlot')
  }
  const trendOpts = (n: string, series: string, short = false) => ({
    start: 0,
    end: lastPoint,
    minutes: 60,
    threshold: 72,
    series,
    short,
  })
  function plot(n: string, opts: ChartOptions) {
    return `<div class="plot" tabindex="0" role="group" aria-label="${n} | ${msg("arrows move cursor")}, ${msg("plus it increases the scale")}" data-plot="${n}" data-opt="${esc(JSON.stringify(opts))}">${trendSVG(n, opts)}<span class="probeRead" hidden></span></div>`
  }
  function lineWidget(n: string, large: boolean): string {
    const unit = n === 'Area' ? msg("MB/s") : msg("k. IOPS"),
      dual = ['TimeSeries', 'Legend', 'Crosshair', 'TimeBrush', 'AnalyticsDashboard', 'TimeRange'].includes(n)
    const toggles = dual
      ? `<div class="uLegend">${[msg("Reading"), msg("Recording")].map((m, i) => `<button data-act="series" data-series="${i ? 'b' : 'a'}" aria-pressed="true"><i style="background:${colors[i]}"></i>${m}</button>`).join('')}</div>`
      : `<span class="fine">${unit}</span>`
    const title = `<div class="uLine">${toggles}${dual ? `<span class="fine">${unit}</span>` : ''}<button hidden class="uLink" data-act="unzoom">${msg("Reset")}</button></div>`
    return `<div class="chartBox">${title}${plot(n, trendOpts(n, dual ? 'both' : 'a'))}${n === 'Thresholds' ? `<input aria-label="${msg("Thread")}" type="range" min="10" max="90" value="72" data-ctrl="threshold">` : ''}${large || n === 'TimeBrush' ? `<div class="plotNote">${msg("Set aside an interval to increase")} | ${msg("double-click")}</div>` : ''}</div>`
  }
  function ring(donut: boolean) {
    const vals = donut ? [66, 18, 12] : [50, 32, 18],
      sum = donut ? 96 : 100
    let portion = 0
    let body = drawAll(vals, (v, i) => {
      let w = (100 * v) / sum,
        off = -portion
      portion += w
      return `<circle cx="62" cy="62" r="${donut ? 49 : 28}" fill="none" stroke="${colors[i]}" stroke-width="${donut ? 15 : 56}" pathLength="100" stroke-dasharray="${w - (donut ? 0.76 : 0.22)} 100" stroke-dashoffset="${off}" transform="rotate(-90 62 62)"/>`
    })
    if (donut) body += runtime.graphics.words('96', 62, 64, 'middle', 'var(--fg)', 26) + runtime.graphics.words(msg("TB"), 62, 83)
    const names = donut ? [msg("Data"), msg("Reserve"), msg("Available")] : ['NVMe', 'SSD', 'HDD']
    return `<div class="ringBox">${runtime.graphics.svgGraph(body, names.map((name, i) => name + ' ' + vals[i]).join(', '), 124, 124)}<div class="rLegend">${drawAll(names, (k, i) => `<div><i style="background:${colors[i]}"></i><span>${k}</span><b>${vals[i]}${donut ? '' : '%'}</b></div>`)}</div></div>`
  }
  function gauge(v: number) {
    return runtime.graphics.svgGraph(
      runtime.graphics.svgPath('M30 101a76 76 0 0 1 152 0', 'var(--line)', 15) +
        runtime.graphics.svgPath(
          'M30 101a76 76 0 0 1 152 0',
          v >= 90 ? 'var(--badP)' : v >= 75 ? 'var(--warnP)' : colors[0],
          15,
          'none',
          `pathLength="100" stroke-dasharray="${v} 100"`,
        ) +
        runtime.graphics.words(v + ' %', 106, 95, 'middle', 'var(--fg)', 31) +
        runtime.graphics.words('0', 30, 125) +
        runtime.graphics.words('100', 182, 125),
      `${msg("Loading")} ` + v + ' %',
      132,
      212,
      'gaugePic',
    )
  }
  function charts(n: string, large: boolean): string {
    const A = colors[0],
      B = colors[1],
      C = colors[2],
      D = colors[3],
      W = colors[4],
      R = 'var(--badP)',
      sc = 'var(--muted)'
    let g = '',
      cap = ''
    if (['TimeSeries', 'Area', 'Legend', 'Crosshair', 'TimeBrush', 'Annotations', 'Thresholds'].includes(n))
      return lineWidget(n, large)
    if (n === 'Pie' || n === 'Donut') return ring(n === 'Donut')
    if (n === 'Gauge')
      return `<div class="gaugeWrap"><div data-result>${gauge(72)}</div><input data-ctrl="gauge" type="range" value="72" aria-label="${msg("Percentage loading")}"></div>`
    if (n === 'BarGauge')
      return (
        '<div class="uStack">' +
        drawAll([72, 55, 83], (v, i) => txt(msg("Node 0") + (i + 1), v + ' %') + bar(v, colors[i])) +
        '</div>'
      )
    if (n === 'Stat')
      return `<div class="statBox"><small>${msg("Productivity")}</small><strong>98 421 <small>IOPS</small></strong>${chip('+12,4 %', 'good', 'trend-up')}</div>`
    if (n === 'Sparkline')
      return `<div class="uStack">${txt(msg("Delay"), msg("0,42 ms"))}${trendSVG(n, { short: true, series: 'a' })}</div>`
    if (n === 'StackedBar' || n === 'GroupedBar' || n === 'Histogram') {
      const hist = n === 'Histogram',
        stack = n === 'StackedBar'
      g += runtime.graphics.baseGrid()
      if (hist) {
        g +=
          drawAll([4, 8, 13, 22, 44, 72, 93, 77, 65, 41, 33, 27, 12, 8, 4, 3], (v, i) =>
            runtime.graphics.rect(8 + 19 * i, 102 - v, 18.3, v, A, 1, v + ` ${msg("observation")}`),
          ) +
          runtime.graphics.words('0', 8, 122) +
          runtime.graphics.words(msg("Delay, ms"), 160, 122) +
          runtime.graphics.words('8', 312, 122)
      } else {
        g += drawAll(range(8), (i) => {
          let a = fixedRead[Math.min(i * 3, lastPoint)] * 0.76,
            b = fixedWrite[Math.min(i * 3, lastPoint)] * 0.68,
            x = 12 + i * 38
          return (
            runtime.graphics.rect(x, 102 - a, stack ? 25 : 13, a, A) +
            runtime.graphics.rect(stack ? x : x + 15, stack ? 101 - a - b : 102 - b, stack ? 25 : 13, b, B) +
            runtime.graphics.words(i + 1, x + 13, 121)
          )
        })
        cap = runtime.graphics.legend(stack ? [msg("Reading"), msg("Recording")] : [msg("Node A"), msg("Node B")])
      }
    } else if (n === 'Heatmap') {
      g +=
        drawAll(
          range(6),
          (i) =>
            runtime.graphics.words('D' + (i + 1), 2, 17 + i * 18, 'start') +
            drawAll(range(15), (j) => {
              let v = 6 + Math.round((((i * 19 + j * 8 + 23 * Math.sin(j / 2 + i)) % 80) + 80) % 80)
              return runtime.graphics.rect(
                26 + j * 19,
                5 + i * 18,
                16,
                15,
                `color-mix(in srgb,var(--lineA) ${v}%,var(--paper))`,
                2,
                `${msg("Disc")} ${i + 1} | ${v} %`,
              )
            }),
        ) +
        runtime.graphics.words('13:00', 26, 126, 'start') +
        runtime.graphics.words('14:00', 309, 126, 'end')
    } else if (['Scatter', 'Bubble'].includes(n)) {
      g =
        runtime.graphics.baseGrid() +
        drawAll(range(n === 'Scatter' ? 46 : 16), (i) => {
          let x = (i * 41) % 98,
            y = (i * 29 + 17) % 55
          return runtime.graphics.cir(
            14 + x * 2.9,
            93 - y - x * 0.29,
            n === 'Scatter' ? 3 : Math.sqrt(12 + ((i * 29) % 140)),
            colors[i % 3],
          )
        }) +
        runtime.graphics.words(msg("Load, %"), 160, 124)
    } else if (n === 'BoxPlot' || n === 'Candlestick') {
      g =
        runtime.graphics.baseGrid() +
        drawAll(range(n === 'BoxPlot' ? 4 : 15), (i) => {
          let b = n === 'BoxPlot',
            x = b ? 48 + 74 * i : 15 + 20.4 * i,
            y = 32 + 20 * Math.sin(i + 3),
            h = 16 + ((i * 7) % 29),
            col = b ? A : i % 3 === 0 ? R : B
          return (
            runtime.graphics.svgPath(`M${x} ${y - 9}v${h + 20}`, col, 1.6) +
            runtime.graphics.rect(x - (b ? 19 : 6), y, b ? 38 : 12, h, col, 2) +
            (b
              ? runtime.graphics.svgPath(`M${x - 19} ${y + h * 0.55}h38`, 'var(--paper)', 2) +
                runtime.graphics.svgPath(`M${x - 9} ${y - 9}h18m-18 ${h + 20}h18`, col) +
                runtime.graphics.words(`${msg("Pool")} ` + (i + 1), x, 123)
              : '')
          )
        })
      if (n === 'Candlestick') g += runtime.graphics.words(msg("Time"), 160, 123)
    } else if (n === 'Waterfall') {
      let running = 0
      g +=
        drawAll([45, 25, -12, 18, -6, 70], (v, i) => {
          if (i === 5) running = 0
          const top = 100 - Math.max(running + v, running)
          running += v
          return (
            runtime.graphics.rect(7 + i * 52, top, 38, Math.abs(v), i === 5 || !i ? A : v > 0 ? B : R) +
            runtime.graphics.words((i && i < 5 && v > 0 ? '+' : '') + v, 26 + 52 * i, top - 5) +
            (i < 5 ? runtime.graphics.svgPath(`M${45 + i * 52} ${100 - running}h14`, sc, 1) : '')
          )
        }) + runtime.graphics.words(msg("Capacity, TB"), 160, 123)
    } else if (n === 'Treemap') {
      g = drawAll<[number, number, number, number, string]>(
        [
          [0, 0, 158, 124, msg("50 TB")],
          [161, 0, 159, 61, msg("25 TB")],
          [161, 64, 94, 60, msg("15 TB")],
          [258, 64, 62, 60, msg("10 TB")],
        ],
        ([x, y, w, h, l], i) =>
          runtime.graphics.rect(x, y, w, h, colors[i], 4) +
          runtime.graphics.words(l, x + w / 2, y + h / 2 + 5, 'middle', i === 0 ? c['on-accent'] : '#10172A', 14),
      )
    } else if (n === 'Sankey') {
      g =
        runtime.graphics.svgPath('M33 53C150 53 160 35 278 35', A, 40, 'none', 'stroke-opacity=".45"') +
        runtime.graphics.svgPath('M33 83C150 83 180 100 278 100', B, 20, 'none', 'stroke-opacity=".64"') +
        runtime.graphics.rect(18, 33, 13, 60, A) +
        runtime.graphics.rect(280, 15, 13, 40, A) +
        runtime.graphics.rect(280, 90, 13, 20, B) +
        runtime.graphics.words('90', 24, 23) +
        runtime.graphics.words('60', 306, 40) +
        runtime.graphics.words('30', 306, 104)
    } else if (n === 'StateTimeline') {
      g =
        drawAll(
          ['A', 'B', 'C'],
          (l, i) =>
            runtime.graphics.words(l, 9, 24 + i * 34) +
            drawAll(range(14), (j) =>
              runtime.graphics.rect(
                23 + j * 21,
                8 + i * 34,
                19,
                22,
                i === 1 && j > 5 && j < 9 ? R : i === 0 && j === 3 ? W : B,
                3,
              ),
            ),
        ) +
        runtime.graphics.words('13:00', 25, 125, 'start') +
        runtime.graphics.words('14:00', 310, 125, 'end')
      cap = runtime.graphics.legend([msg("Staffed"), msg("Pause"), msg("Refusal")], [B, W, R])
    } else throw Error(`${msg("No schedule")} ` + n)
    return `<div class="chartBox">${runtime.graphics.svgGraph(g, products[n].title)}${cap}</div>`
  }
  function repaintPlot(el: HTMLElement, props: ChartOptions = {}) {
    const opts = Object.assign(JSON.parse(el.dataset.opt!), props)
    el.dataset.opt = JSON.stringify(opts)
    el.querySelector<HTMLElement>('svg')!.outerHTML = trendSVG(el.dataset.plot!, opts)
    el.querySelector<HTMLElement>('.probeRead')!.hidden = true
  }
  function pointAt(el: HTMLElement, x: number) {
    const { start, end } = JSON.parse(el.dataset.opt!),
      b = el.querySelector<HTMLElement>('svg')!.getBoundingClientRect()
    return Math.round(
      start + Math.min(1, Math.max(0, (((x - b.left) / b.width) * 320 - 8) / 304)) * (end - start),
    )
  }
  function runProbe(el: HTMLElement, point?: number) {
    const d = el.closest<HTMLElement>('[data-id]')
    d!.querySelectorAll<HTMLElement>('.plot').forEach((p) => {
      const o = JSON.parse(p.dataset.opt!),
        pos = point ?? Math.round((o.start + o.end) / 2),
        x = 8 + (304 * (pos - o.start)) / (o.end - o.start)
      const h = o.short ? 65 : 100
      const guide = p.querySelector<HTMLElement>('.guide'),
        tip = p.querySelector<HTMLElement>('.probeRead')
      guide!.setAttribute('visibility', 'visible')
      guide!.setAttribute('transform', 'translate(' + x + ' 0)')
      p.dataset.cursor = String(pos)
      const y = (a: number) => h - (a * (h - 6)) / chartScale
      for (let [cls, v, hide] of [
        ['.rDot', fixedRead[pos], o.series === 'b'],
        ['.wDot', fixedWrite[pos], o.series === 'a'],
      ]) {
        const dot = p.querySelector<HTMLElement>(cls)
        dot!.style.display = hide ? 'none' : ''
        dot!.setAttribute('cy', String(y(Number(v))))
      }
      const clock = 840 - Math.round(((o.minutes || 60) * (lastPoint - pos)) / lastPoint)
      tip!.textContent =
        Math.floor(clock / 60) +
        ':' +
        String(clock % 60).padStart(2, '0') +
        ' | ' +
        (o.series === 'b'
          ? fixedWrite[pos]
          : o.series === 'a'
            ? fixedRead[pos]
            : fixedRead[pos] + ' / ' + fixedWrite[pos])
      tip!.hidden = false
      tip!.style.left = x > 160 ? '3%' : 'auto'
      tip!.style.right = x > 160 ? 'auto' : '3%'
    })
  }
  let selecting: { p: HTMLElement; i: number } | null = null
  function hideProbe(el: HTMLElement) {
    el.closest<HTMLElement>('[data-id]')
      ?.querySelectorAll<HTMLElement>('.plot')
      .forEach((p) => {
        p.querySelector<HTMLElement>('.probeRead')!.hidden = true
        p.querySelector<HTMLElement>('.guide')!.setAttribute('visibility', 'hidden')
      })
  }
  function zoomStage(el: HTMLElement, a?: number, b?: number) {
    if (a !== undefined && b !== undefined && Math.abs(a - b) < 2) return
    let host = el.closest<HTMLElement>('[data-id]')
    host!
      .querySelectorAll<HTMLElement>('.plot')
      .forEach((p) =>
        repaintPlot(p, { start: Math.min(a ?? 0, b ?? lastPoint), end: Math.max(a ?? 0, b ?? lastPoint) }),
      )
    const reset = host!.querySelector<HTMLElement>('[data-act=unzoom]')
    if (reset) reset.hidden = a === undefined
  }
  listen(scope, 'pointerdown', (e) => {
    const p = e.target.closest<HTMLElement>('.plot')
    if (!p || e.button !== 0) return
    p.setPointerCapture(e.pointerId)
    selecting = { p, i: pointAt(p, e.clientX) }
    runProbe(p, selecting!.i)
  })
  listen(scope, 'pointermove', (e) => {
    const p = e.target.closest<HTMLElement>('.plot')
    if (!p) return
    const i = pointAt(p, e.clientX)
    runProbe(p, i)
    if (selecting?.p === p) {
      let o = JSON.parse(p.dataset.opt!),
        box = p.querySelector<HTMLElement>('.brush')
      box!.setAttribute('x', String(8 + ((Math.min(i, selecting.i) - o.start) * 304) / (o.end - o.start)))
      box!.setAttribute('width', String((Math.abs(i - selecting.i) * 304) / (o.end - o.start)))
    }
  })
  listen(scope, 'pointerout', (e) => {
    const p = e.target.closest<HTMLElement>('.plot')
    if (p && !p.contains(e.relatedTarget as Node | null) && !selecting) hideProbe(p)
  })
  listen(scope, 'pointerup', (e) => {
    if (selecting) {
      const { p, i } = selecting
      selecting = null
      p.querySelector<HTMLElement>('.brush')!.setAttribute('width', '0')
      zoomStage(p, i, pointAt(p, e.clientX))
    }
  })
  listen(scope, 'pointercancel', () => {
    if (selecting) {
      selecting.p.querySelector<HTMLElement>('.brush')!.setAttribute('width', '0')
      selecting = null
    }
  })
  listen(scope, 'dblclick', (e) => {
    const p = e.target.closest<HTMLElement>('.plot')
    if (p) zoomStage(p)
  })
  return { charts, trendSVG, plot, trendOpts, lineWidget, gauge, repaintPlot, zoomStage, hideProbe, runProbe, ring }
}

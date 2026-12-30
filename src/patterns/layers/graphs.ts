import type { Runtime } from '../runtime'

export function createGraphs(runtime: Runtime) {
  const { drawAll, range, msg } = runtime.surface
  function renderGraph(kind: string, label: string, period = 0, seed = 0): string {
    let svg = '',
      hint = ''
    const m = kind,
      is = (...list: string[]) => list.includes(m),
      C = runtime.primitives.accentColor,
      D = drawAll,
      R = (n: number, f: (index: number) => string) => D(range(n), f),
      a = (i: number) => Math.abs(Math.sin((i + 73) * 2.34 + period * 4.6 + seed * 0.8) * 611.38) % 1,
      B = (x: number, y: number, w: number, h: number, c: string | number = 0, r = 2, t = '') => runtime.graphics.rect(x, y, w, h, typeof c === 'number' ? C(c) : c, r, t),
      L = (x: number, y: number, u: number, v: number, c = 'var(--line)', w = 1) => runtime.graphics.svgPath(`M${x} ${y}L${u} ${v}`, c, w),
      pt = (i: number, d: number, n = 8, x = 160, y = 78): [number, number] => [
        x + d * Math.sin((2 * Math.PI * i) / n),
        y - d * Math.cos((2 * Math.PI * i) / n),
      ],
      poly = (p: number[][], c: string, w = 2, f = 'none', other = '') => runtime.graphics.svgPath('M' + p.join(' L'), c, w, f, other),
      alpha = (v: number, s: string) => `<g opacity="${v}">${s}</g>`,
      grid = R(5, (i) => L(10, 12 + i * 32, 310, 12 + i * 32)),
      arc = (r: number, p: number, l: number, w: number, c: string) =>
        `<circle cx="160" cy="78" transform="rotate(-90 160 78)" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" pathLength="100" stroke-dasharray="${l} 100" stroke-dashoffset="${-p}"/>`
    if (m === 'radar')
      svg =
        R(4, (i) =>
          poly(
            range(9).map((j) => pt(j, 16 * (i + 1))),
            'var(--line)',
            1,
          ),
        ) +
        R(2, (i) =>
          poly(
            range(9).map((j) => pt(j, 20 + 44 * a(i * 9 + (j % 8)))),
            C(i),
            2,
            C(i) + '28',
          ),
        ) +
        R(8, (i) => runtime.graphics.cir(...pt(i, 20 + 44 * a(i)), 3, C(0)))
    else if (is('rose', 'polar', 'radial', 'chord', 'semi', 'concentric', 'sun')) {
      if (m === 'chord')
        svg = R(
          10,
          (i) =>
            arc(64, i * 10, 9, 10, C(i)) +
            alpha(
              0.55,
              runtime.graphics.svgPath(
                `M${pt(i, 58, 10)}Q160,78 ${pt(i + 3 + Math.floor(a(i) * 4), 58, 10)}`,
                C(i),
                3 + a(i) * 6,
              ),
            ),
        )
      else if (m === 'semi')
        svg =
          `<g transform="translate(0 60) rotate(-90 160 78)">${arc(103, 0, 50, 24, 'var(--line)') + arc(103, 0, 28 + a(3) * 20, 24, C(0))}</g>` +
          runtime.graphics.words(Math.round(56 + a(3) * 40) + '%', 160, 118, 'middle', 'var(--fg)', 32)
      else if (m === 'concentric')
        svg = R(
          4,
          (i) => arc(63 - i * 15, 0, 100, 10, 'var(--line)') + arc(63 - i * 15, 0, 35 + a(i) * 60, 10, C(i)),
        )
      else if (m === 'sun')
        svg = R(
          4,
          (i) =>
            arc(34, i * 25, 24.5, 26, C(i)) +
            arc(60, i * 25, 9 + a(i) * 4, 21, C(i)) +
            alpha(0.48, arc(60, i * 25 + 9.5 + a(i) * 4, 15 - a(i) * 4, 21, C(i))),
        )
      else {
        let n = m === 'rose' ? 28 : m === 'radial' ? 40 : 12
        svg =
          R(3, (i) => arc(20 + i * 21, 0, 100, 1, 'var(--line)')) +
          R(n, (i) => {
            let v = 18 + a(i) * 50
            return m === 'radial'
              ? L(...pt(i, 20, n), ...pt(i, v + 6, n), C(Math.floor(i / 8)), 4)
              : arc(v / 2 + 5, (i * 100) / n, 94 / n, v - 9, C(m === 'rose' ? i % 3 : i))
          })
      }
    } else if (is('waffle', 'calendarHeat', 'dots', 'unitChart', 'hex', 'corr', 'confusion', 'raster')) {
      const w = {
          waffle: 14,
          calendarHeat: 18,
          dots: 18,
          unitChart: 10,
          hex: 17,
          corr: 7,
          confusion: 4,
          raster: 32,
        }[m],
        h = Math.min(Math.ceil(w! / 2), m === 'corr' ? 7 : m === 'confusion' ? 4 : 7)
      let z = Math.min(298 / w!, 142 / h)
      svg = R(w! * h, (i) => {
        let x = i % w!,
          y = Math.floor(i / w!),
          X = 160 - (w! * z) / 2 + x * z,
          Y = 78 - (h * z) / 2 + y * z,
          v = a(i),
          c = C(Math.floor(2 * v))
        if (m === 'hex')
          return alpha(
            0.2 + 0.8 * v,
            poly(
              range(7).map((j) => pt(j, z * 0.54, 6, X + z * (0.5 + (y % 2) * 0.5), Y + z * 0.5)),
              'none',
              0,
              C(0),
            ),
          )
        if (m === 'dots') return runtime.graphics.cir(X + z / 2, Y + z / 2, z * (0.12 + v * 0.34), C(y % 3))
        if (m === 'unitChart')
          return alpha(
            i < 35 + 10 * a(0) ? 1 : 0.22,
            runtime.graphics.cir(X + z * 0.5, Y + 6, 4, C(2)) + B(X + 7, Y + 12, z - 14, z - 13, 2, 4),
          )
        if (m === 'raster') return v > 0.54 ? B(X, Y * 1.6 - 40, 3, 14, y) : ''
        if (is('corr', 'confusion')) {
          v = x === y ? 1 : m === 'corr' ? a(Math.max(x, y) + Math.min(x, y) * 15) : v * 0.3
          return (
            alpha(0.14 + 0.8 * v, B(X, Y, z - 2, z - 2, x === y ? 0 : 2, 2, Math.round(v * 100) + '%')) +
            (w === 4
              ? runtime.graphics.words(
                  Math.round(v * 100),
                  X + z / 2,
                  Y + z * 0.6,
                  'middle',
                  x === y ? 'white' : 'var(--fg)',
                  12,
                )
              : '')
          )
        }
        return alpha(
          m === 'waffle' ? 1 : 0.1 + v * 0.9,
          B(
            X,
            Y,
            z - 3,
            z - 3,
            m === 'waffle' && i > 55 + 34 * a(0) ? 'var(--line)' : m === 'waffle' ? 1 : 0,
            3,
          ),
        )
      })
    } else if (is('mosaic', 'mekko')) {
      let x = 10
      svg = D(m === 'mosaic' ? [137, 78, 42, 38] : [29, 48, 62, 75, 81], (w, i) => {
        let l = x
        x += w
        let h = 25 + 80 * a(i)
        return B(l, 10, w - 3, h, i) + B(l, h + 13, w - 3, 131 - h, i + 2)
      })
    } else if (
      is(
        'bullet',
        'mirror',
        'diverge',
        'intervals',
        'gantt',
        'swim',
        'funnel',
        'pyramid',
        'dumbbell',
        'lollipop',
      )
    ) {
      svg = R(6, (i) => {
        let y = 9 + i * 24,
          v = Math.round(36 + 88 * a(i)),
          k = i % 3
        if (is('funnel', 'pyramid')) {
          let l = m === 'funnel' ? 5 - i : i,
            w = 34 + 20 * l,
            b = w + (m === 'funnel' ? -16 : 16)
          return poly(
            [
              [160 - w, y],
              [160 + w, y],
              [160 + b, y + 21],
              [160 - b, y + 21],
            ],
            'none',
            0,
            C(i),
          )
        }
        if (m === 'mirror') return B(158 - v, y, v, 17, 2) + B(162, y, 25 + 105 * a(i + 6), 17, 1)
        if (m === 'diverge')
          return (
            L(160, y - 1, 160, y + 23) + B(a(i + 13) > 0.5 ? 160 : 160 - v, y, v, 17, a(i + 13) > 0.5 ? 1 : 4)
          )
        if (is('gantt', 'swim'))
          return (
            L(10, y + 20, 310, y + 20) +
            B(10 + i * 34, y, 50 + v * 0.5, 15, k) +
            (m === 'swim'
              ? B(112 + i * 34, y, 18, 15, 3)
              : i < 5
                ? runtime.graphics.svgPath(`M${46 + i * 34} ${y + 15}v7`, C(k), 1.6)
                : '')
          )
        if (m === 'bullet')
          return (
            B(10, y, 298, 18, 'var(--line)') +
            B(10, y + 4, v * 2, 10, k) +
            L(190, y - 1, 190, y + 19, 'var(--fg)', 2)
          )
        if (m === 'intervals') return B(v, y, 100 + a(i + 9) * 70, 16, k)
        let l = m === 'lollipop' ? 12 : 25 + 75 * a(i + 7)
        return (
          L(l, y + 9, 150 + v, y + 9, C(k), 2) +
          runtime.graphics.cir(v + 150, y + 9, 6, C(k)) +
          (m === 'dumbbell' ? runtime.graphics.cir(l, y + 9, 6, C(3)) : '')
        )
      })
    } else if (is('density', 'violin', 'ridges')) {
      svg =
        grid +
        R(m === 'violin' ? 6 : 4, (i) => {
          let g = range(62).map(
            (j) => Math.exp(-((j - 20 - 20 * a(i)) ** 2) / 120) + 0.6 * Math.exp(-((j - 16) ** 2) / 50),
          )
          let p = g.map((v, j) =>
            m === 'violin'
              ? [32 + i * 51 - v * 14, 8 + j * 2.22]
              : [9 + j * 4.9, (m === 'ridges' ? 55 + i * 29 : 140) - v * (m === 'ridges' ? 36 : 84)],
          )
          if (m === 'violin') p.push(...p.map(([x, y]) => [64 + i * 102 - x, y]).reverse())
          return poly(p, C(i), 1.6, C(i) + '46')
        })
    } else if (is('bump', 'slope', 'parallel', 'trace')) {
      let n = m === 'slope' ? 2 : 7
      svg =
        R(n, (j) => L(22 + (276 * j) / (n - 1), 9, 22 + (276 * j) / (n - 1), 144)) +
        R(m === 'trace' ? 1 : 5, (i) => {
          let p = range(m === 'trace' ? 14 : n).map((j) =>
            m === 'trace'
              ? [22 + 274 * a(j), 12 + 126 * a(j + 21)]
              : [
                  22 + (276 * j) / (n - 1),
                  m === 'bump' ? 15 + 29 * ((i + Math.floor(a(j) * 5)) % 5) : 10 + a(j + i * 10) * 123,
                ],
          )
          return poly(p, C(i), 2) + D(p, (xy) => runtime.graphics.cir(xy[0], xy[1], m === 'parallel' ? 2 : 4, C(i)))
        })
    } else if (is('ticks', 'wins', 'spark', 'errorbar', 'pareto', 'strip')) {
      let n = m === 'strip' ? 80 : m === 'pareto' ? 12 : 24,
        w = 293 / n
      svg =
        grid +
        R(n, (i) => {
          let x = 13 + w * i,
            y = 89 + 28 * Math.sin(i / 4) - 43 * a(i),
            c = a(i + 1) > 0.46 ? 1 : 4
          if (m === 'ticks')
            return (
              L(x, y - 20, x, y + 20, C(c), 2) +
              L(x - 4, y - 8, x, y - 8, C(c), 2) +
              L(x, y + 9, x + 4, y + 9, C(c), 2)
            )
          if (m === 'errorbar')
            return (
              L(x, y - 12, x, y + 12, C(0), 1.5) +
              L(x - 4, y + 12, x + 4, y + 12, C(0)) +
              L(x - 4, y - 12, x + 4, y - 12, C(0)) +
              runtime.graphics.cir(x, y, 3.8, C(2))
            )
          if (m === 'strip') return runtime.graphics.cir(x, 78 + ((i % 3) - 1) * 38 + 18 * a(i), 3, C(i % 3))
          if (m === 'wins') return B(x, c === 1 ? 20 : 79, w - 3, 56, c)
          if (m === 'pareto') y = 24 + 110 * (1 - Math.exp(-i * 0.26)) + (1 - a(i)) * 4
          return B(x, y, w - 3, 141 - y, 0)
        }) +
        (m === 'pareto'
          ? poly(
              range(n).map((j) => [20 + j * w, 140 - 127 * (1 - Math.exp(-j * 0.33))]),
              C(3),
              3,
            )
          : '')
    } else {
      let n = 36
      svg = grid
      let p = range(n).map((i) => [12 + 8.45 * i, 77 - 22 * Math.sin(i * 0.32) - 14 * a(i)])
      if (is('band', 'fan')) {
        let t = p.map(([x, y], i) => [x, y + (m === 'band' ? 21 : 1.04 * i)])
        svg += poly(t.concat(t.map(([x, y], i) => [x, 2 * p[i][1] - y]).reverse()), 'none', 0, C(0) + '38')
      }
      if (m === 'stair')
        p = p.flatMap(([x, y], i) => [
          [x, p[Math.max(0, i - 1)][1]],
          [x, y],
        ])
      if (m === 'control')
        svg +=
          L(9, 43, 311, 43, C(4)) +
          L(9, 107, 311, 107, C(4)) +
          D(p, ([x, y]) => runtime.graphics.cir(x, y, 2.7, C(y < 43 ? 4 : 0)))
      if (is('stream', 'cumulative', 'horizon', 'cycle'))
        svg += R(4, (j) => {
          let u = p.map(([x, y], i) => [
            x,
            m === 'cycle'
              ? 23 + 32 * j + 12 * Math.sin(i * 0.38 + j) + a(i + j) * 6
              : m === 'horizon'
                ? 139 - (((145 - y) * (j + 1)) % 94)
                : m === 'stream'
                  ? y - 30 + j * (16 + 5 * Math.sin(i / 4))
                  : 141 - (j + 1) * (i * 0.66 + 3 + a(i) * 3),
          ])
          return poly(
            u.concat(
              m === 'cycle'
                ? []
                : m === 'stream'
                  ? u.map(([x, y], i) => [x, y + 16 + 5 * Math.sin(i / 4)]).reverse()
                  : [
                      [308, 141],
                      [12, 141],
                    ],
            ),
            C(j),
            1.7,
            m === 'cycle' ? 'none' : C(j) + (m === 'stream' ? 'b0' : '52'),
          )
        })
      else if (m === 'depth')
        svg += R(2, (j) =>
          poly(
            [
              [160, 142],
              ...range(18).map((i) => [160 + (j ? 1 : -1) * 8.3 * i, 140 - i * 7 - a(i) * 10]),
              [j ? 303 : 17, 142],
            ],
            C(j ? 4 : 1),
            2,
            C(j ? 4 : 1) + '48',
          ),
        )
      else svg += poly(p, C(0), 2.6)
    }
    return runtime.primitives.stack(runtime.primitives.headerRow(label, runtime.recordViews.tabList('i', [msg("7 d"), msg("30 d"), msg("90 d")], period)), runtime.graphics.svgGraph(svg, label, 156))
  }
  return { renderGraph }
}

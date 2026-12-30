import type { Runtime } from '../runtime'
import type { Child } from '../model'
import { icon } from './surface'

export function createEquipment(runtime: Runtime) {
  const { props, txt, chip, msg, drawAll, range, bar, colors, toggle, pickOpt, btn, table, locale } = runtime.surface
  function enclosure() {
    return `<div class="shelfView">${txt('JBOD-01', chip(msg("24 slot"), 'neutral'))}<div class="rackPlate"><div class="rackSlots">${drawAll(range(24), (i) => `<button data-act="slot" data-slot="${i + 1}" title="${msg("Slot")} ${i + 1}" aria-label="${msg("Slot")} ${i + 1}" aria-pressed="${i === 7}" class="${i > 21 ? 'vacant' : i === 7 ? 'warm' : i === 16 ? 'lost' : ''}"><i></i></button>`)}</div></div><div class="uLine"><span data-slotlabel>${msg("Slot")} 08 | SSD</span><span data-slotstat>${chip(msg("Attention"), 'warn')}</span></div></div>`
  }
  const nodeBox = (i: string, s: string) => `<span class="nodeBox">${icon(i)}${s}</span>`
  function topo(missing = false) {
    return `<div class="topo">${nodeBox('server', msg("Host"))}<div class="fork"><span>${nodeBox('controller', 'A')}</span><span class="${missing ? 'broken' : ''}">${nodeBox('controller', 'B')}</span></div>${nodeBox('enclosure', 'JBOD')}</div>`
  }
  function hardware(n: string): string {
    const stat = (ic: string, label: string, main: string, foot?: string) =>
      `<div class="hardware"><div class="hardwareIcon">${icon(ic)}</div><div><div class="fine">${label}</div><b>${main}</b><div class="fine">${foot}</div></div></div>`
    switch (n) {
      case 'Drive':
        return stat('nvme', msg("Slot 03 | Online"), msg("NVMe | 3,84 TB"), msg("34 °C | Depreciation 7 %"))
      case 'Enclosure':
        return enclosure()
      case 'Controller':
        return `<div class="ctrlPair">${drawAll(['A', 'B'], (v, i) => `<div>${icon('controller')}<b>${msg("Node")} ${v}</b><small>${i ? msg("Reserve") : msg("Leading")}</small>${bar(i ? 27 : 69, i ? colors[1] : colors[0])}<small>CPU | ${i ? 27 : 69}%</small></div>`)}</div>`
      case 'Port':
        return `<div class="portBox">${drawAll(range(6), (i) => `<button data-act="port" data-port="${i + 1}" aria-pressed="${!i}">${icon('fibre')}<span>${i + 1}</span></button>`)}</div><div data-result>FC 01 | 32 ${msg("Gbit")}/${msg("s")}</div>`
      case 'NetworkLink':
        return `<div class="connection">${nodeBox('server', msg("Node A"))}<span>25 ${msg("Gbit")}/${msg("s")}</span>${nodeBox('switch', 'SW-1')}</div>`
      case 'Multipath':
        return `<div data-result>${topo()}</div>${toggle(msg("Disconnect path B"), false, 'switch', 'data-ctrl="mp"')}<span class="fine" data-mp>${msg("Available")} 2 ${msg("path")}</span>`
      case 'RAID':
        return `<div class="uLine"><b>6 × 4 ${msg("TB")}</b>${pickOpt('raid', ['RAID 5', 'RAID 6', 'RAID 10'], 'RAID 6', msg("Level RAID"))}</div><div data-result>${raidInfo(2)}</div>`
      case 'StoragePool':
        return `<div class="uStack">${txt('NVMe-01', chip(msg("Online")))}<div class="metricNum">66 <small>/ 96 ${msg("TB")}</small></div>${bar(68.75)}${txt(msg("Available"), msg("30 TB"))}</div>`
      case 'LUN':
        return stat('lun', 'LUN 04', msg("db-01 | 2 TB"), msg("Host esx-04 | RW"))
      case 'Volume':
        return stat('volume', msg("Data volume"), msg("db-01 | 2 TB"), msg("Thin provisioning | RAID 6"))
      case 'Snapshot':
        return `<details open class="tree"><summary>${icon('volume')}db-01</summary><div>${icon('snapshot')}${msg("Today")} | 12:00</div><div>${icon('snapshot')}${msg("Yesterday")} | 23:00</div></details>`
      case 'Topology':
        return topo()
      case 'Replication':
        return `<div class="connection">${nodeBox('storage', 'DC-1')}<span data-result>${icon('replica')}42 ${msg("ms")}</span>${nodeBox('storage', 'DC-2')}</div>${btn('pauseReplica', msg("Pause"), 'pause', 'plain')}`
      case 'Rebuild': {
        const progress = Math.max(0, Math.min(100, Number(props.initialState?.progress ?? 68)))
        const complete = progress === 100
        const disabled = complete || props.initialState?.running ? 'disabled' : ''
        return `<div class="uStack">${txt(msg("RAID 6 | 320 MB/s"), '<span data-result>' + progress + ' %</span>')}${bar(progress)}${btn('rebuild', complete ? msg("Completed") : msg("Continue"), 'play', 'plain', disabled)}</div>`
      }
      case 'Health':
        return `<details class="tree"><summary>${chip(msg("1 warning"), 'warn', 'warning')}</summary><p>${msg("Shelf")} 01 | ${msg("Slot")} 08</p><p>${msg("Disc temperature")} 61 °C</p></details>${txt(msg("Controllers"), msg("2 from 2"))}${txt(msg("Ways"), msg("4 from 4"))}`
    }
    throw new Error('Unknown equipment: ' + n)
  }
  function raidInfo(parity: number) {
    return `<div class="raidRow">${drawAll(range(6), (i) => `<span class="${i >= 6 - parity ? 'aux' : ''}">${icon('disk')}</span>`)}</div>${txt(msg("Design capacity"), (6 - parity) * 4 + ` ${msg("TB")}`)}`
  }
  const volumes: [string, number][] = [
    ['db-01', 12],
    ['archive', 64],
    ['logs', 8],
    ['backup', 24],
  ]
  const diskList = ['NVMe-01', 'NVMe-02', 'SSD-03', 'HDD-04']
  const utable = (heads: Child[], rows: Child[][]) => `<div class="uTable">${table(heads, rows)}</div>`
  const listRows = (rs: [string, number][]) =>
    rs.map(([x, v]) => txt(x, v + ` ${msg("TB")}`)).join('') || `<span class="fine">${msg("No matches")}</span>`
  function dataGrid(k = 0, sign = 1) {
    const sorted = [...volumes].sort((a, b) => sign * (k ? a[1] - b[1] : a[0].localeCompare(b[0], locale)))
    return utable(
      [msg("Name"), msg("TB")].map(
        (m, i) =>
          `<button data-act="sort" data-col="${i}" data-dir="${k === i ? sign : 0}">${m}${k === i ? (sign > 0 ? ' ↑' : ' ↓') : ''}</button>`,
      ),
      sorted.map(([name, v]) => [icon('volume') + name, v]),
    )
  }
  return { hardware, enclosure, raidInfo, topo, diskList, listRows, volumes, dataGrid, utable }
}

import type { DomainProfile, GridRecord, PatternDefinition } from './Pattern'

export type Markup = string
export type Child = string | number | boolean | null | undefined
export type Index = number
export type Row = Omit<GridRecord, 'id' | 'ic'> & { id: number; ref: string; ic: string }
export interface FilterRule { key: number; op: number; num: number | string }
/** Local grid state. Index fields refer to the original row order. */
export interface GridState {
  /** Active data source index. */
  src: number
  /** Local record copies in input order. */
  rows: Row[]
  /** Sort column index. A value of -1 preserves input order. */
  sort: number
  /** Sort direction. Use 1 for ascending and -1 for descending. */
  sign: number
  /** Active row index. */
  id: number
  /** Selected row indices. */
  sel: number[]
  /** Expanded row indices. */
  open: number[]
  /** Pinned row indices. */
  pins: number[]
  /** Search text. */
  query: string
  /** Active view mode. */
  mode: number
  /** Filter rules in evaluation order. */
  rule: FilterRule[]
  /** Combine filters with any match when set to 1. */
  or: number
  /** Active tab index. */
  tab: number
  /** Stage filter. Zero includes all stages. */
  stage: number
  /** Visible column order. */
  columns: number[]
  /** Hidden column indices. */
  hide: number[]
  /** Zero-based page index. */
  page: number
  /** Edited row index. A value of -1 closes the editor. */
  edit: number
  /** Previous and current cell values for each edit. */
  history: { id: number; before: string; after: string }[]
  /** Active detail or filter panel. */
  panel: string
  /** Current owner index. */
  actor: number
  /** Active pane. */
  pane?: number
  /** Range selection anchor. */
  anchor?: number
  /** Saved grid settings. */
  view: Partial<GridState> | null
  /** First row in the comparison. */
  first: number
  /** Last row in the comparison. */
  last: number
  /** Selected day. */
  day: number
  /** Column mapping for imported records. */
  mapping: number[]
  /** Confirmation status. */
  confirmed: boolean
  /** Recovery status. */
  recovered?: boolean
  /** Selected record IDs in selection order. */
  selectedIds?: string[]
  /** ID of the active record. */
  activeId?: string
}
/** Selection, quantity and input values for presets and compositions. */
export interface ControlState {
  /** Selected option or object index. */
  i: number
  /** Secondary selection, such as a time slot or stage. */
  k: number
  /** Current quantity. */
  q: number
  /** Toggle state for the primary action. */
  x: boolean
  /** Selected option indices. */
  set: number[]
  /** Input values keyed by field name. */
  vals: Record<string, string>
  /** Editable list of options. */
  items: string[] | null
  /** Entered PIN. */
  pin?: string
  /** Selected file name. */
  file?: string
  /** Drawing data. */
  ink?: string
  /** Selected person index. */
  person?: number
  /** Second comparison index. */
  k2?: number
  /** State for a nested control. */
  inner?: ControlState | null
  /** Choices for a nested control. */
  options?: string[]
  /** Keyboard shortcut sequence. */
  keys?: string[]
}
export interface WorkflowRow { name: string; v: number; p: number; owner: number; id: string }
/** Process data and undo history for a domain workflow. */
export interface WorkflowState {
  /** Local record copies in input order. */
  rows: WorkflowRow[]
  /** Current workflow step. */
  ix: number
  /** Selected row indices. */
  sel: number
  /** Selected unit index. */
  unit: number
  /** Activity history. */
  track: string[]
  /** Snapshots available for undo. */
  hist: Partial<WorkflowState>[]
  /** Checklist selections for each record. */
  checks: number[][]
  /** Occupied slots. */
  busy: number[]
  /** Resource assignments. */
  assigned: number[]
  /** Available capacity. */
  cap: number
  /** Threshold for the active rule. */
  cut: number
  /** Completion flags in record order. */
  done: boolean[]
}
export interface Descriptor extends PatternDefinition {
  recipe?: [string, string, string[]]
  domain?: DomainProfile
  story?: DomainProfile
  icon?: string
  relatedScenario?: string
}
export type Recipe = Descriptor & { recipe: [string, string, string[]] }
export type Composition = Recipe & { domain: DomainProfile }
export interface ChartOptions {
  start?: number
  end?: number
  minutes?: number
  threshold?: number
  series?: string
  short?: boolean
  accent?: string
}
export interface Pool {
  name: string
  raid: string
  total: number
  res: number
  data: number
  vols: [string, number][]
  locked: boolean
  disks: number
  event: string[]
}
export interface History<T> { past: T[]; future: T[]; values: T }
export interface Panel { k: number; title: string; wide: boolean; tall: boolean; hidden: boolean; color: string; mode: number }
export interface Workspace {
  style: string
  theme: string
  accent: string
  size: number
  radius: number
  height: number
  locked: boolean
  keys: string
  detail: boolean
}
export interface Area {
  name: string
  temp: number
  target: number
  level: number
  light: boolean
  blinds: number
  outlet: boolean
  online: boolean
  humidity: number
}
export interface SceneStates {
  workflow: WorkflowState
  ObjectExplorer: { id: number; tab: number; view: number; checks: number[]; pools: Pool[] }
  EquipmentMap: { id: number; view: number; filter: number; lost: number[]; led: number[] }
  WarehouseMap: { id: number; view: number; qty: number[]; picked: number }
  ServiceBoard: History<number[]>
  ResourcePlanner: { room: number; time: number; len: number; booked: number[][]; busy: number[][] }
  AccessMatrix: { base: number[]; settled: number[]; version: number }
  PipelineMonitor: { id: number; done: boolean[]; attempts: number[] }
  DocumentReview: { id: number; done: boolean[]; notes: string[][]; approved: boolean; drafts: string[] }
  Storefront: { type: number; cart: number[] }
  IncidentReview: { point: number; ack: boolean; closed: boolean }
  DashboardStudio: History<Panel[]> & { period: number }
  WorkspaceStudio: { id: number; items: Workspace[] }
  DesktopShell: { d: number; opened: (number | null)[]; mode: string[]; menu: boolean; tray: boolean; wifi: boolean; brightness: number; entry: number; read: boolean }
  SalesDesk: { id: number; deals: { name: string; amount: number; stage: number; contact: string; next: string; events: string[] }[] }
  AlertConsole: { id: number; filter: number; minute: number; until: number[]; acked: boolean[] }
  KnowledgeSite: { id: number | null; filter: number; query: string; saved: number[]; section: number }
  LaunchPage: { plan: number; cycle: number; submitted: boolean; email?: string }
  SmartHome: { id: number; saved: Partial<Area>[] | null; areas: Area[] }
  CheckoutFlow: { qty: number; sku: number; delivery: number; promo: boolean; step: number; bad: boolean }
}
export type SceneKey = keyof SceneStates
export type SceneFactory = { [K in SceneKey]: () => SceneStates[K] }
export type SceneRenderer = { [K in SceneKey]: (state: SceneStates[K]) => string }
export type SceneAction = { [K in SceneKey]: (state: SceneStates[K], action: string, value: string, extra: string, event: Partial<UiEvent>) => void | false }

export type FormControl = HTMLInputElement & { selectedIndex: number }
export type UiEvent = Omit<MouseEvent & KeyboardEvent & PointerEvent & DragEvent & TouchEvent, 'detail' | 'target'> & {
  target: FormControl
  detail: { key: string; index: number }
}

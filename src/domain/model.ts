import type { DomainProfile, DomainRecord, ReportMode } from './types'

export function recordsOf(profile: DomainProfile): readonly DomainRecord[] {
  const rows = profile.records ?? profile.names?.map((name) => ({ id: name, name })) ?? []
  if (new Set(rows.map((r) => r.id)).size !== rows.length) throw new Error('Duplicate record ID')
  return rows
}

export function reportContent(records: readonly DomainRecord[], mode: ReportMode) {
  const project = (r: DomainRecord) =>
    mode === 'records'
      ? r
      : mode === 'stages'
        ? { id: r.id, name: r.name, stage: r.stage }
        : { id: r.id, name: r.name, amount: r.amount }

  return JSON.stringify(records.map(project))
}

export function totalAmount(rows: readonly DomainRecord[], ids?: readonly string[]) {
  return rows.reduce((s, r) => s + (!ids || ids.includes(r.id) ? (r.amount ?? 0) : 0), 0)
}

export function rank(rows: readonly DomainRecord[], ascending: boolean) {
  return [...rows].sort((a, b) => ((a.amount ?? 0) - (b.amount ?? 0)) * (ascending ? 1 : -1))
}

export function compare(rows: readonly DomainRecord[], record: DomainRecord, id: string) {
  const choices = rows.filter((row) => row.id !== record.id)
  const other = rows.find((row) => row.id === id) ?? choices[0]
  const difference =
    record.amount !== undefined && other?.amount !== undefined
      ? Math.abs(record.amount - other.amount)
      : undefined
  return { choices, other, difference }
}

export function matches(rows: readonly DomainRecord[], query: string, locale: string) {
  const text = query.toLocaleLowerCase(locale)
  return rows.filter((row) => row.name.toLocaleLowerCase(locale).includes(text))
}

export function stageRows(rows: readonly DomainRecord[], stage?: string) {
  return rows.filter((row) => row.stage === stage)
}

export function report(code: string, records: readonly DomainRecord[], mode: ReportMode) {
  return { name: code + '.json', type: 'application/json', content: reportContent(records, mode) }
}

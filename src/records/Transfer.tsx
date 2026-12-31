import { Button } from '../base/actions/Button'
import { Collection, Table } from './Grid'
import { fields, recordsFile } from './model'
import type { ImportMappingProps, RecordsProps } from './types'
import { useImportMapping } from './useImportMapping'
import { useRecords } from './useRecords'

export function ExportBuilder(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection
      model={m}
      title="Export"
      tools={
        props.onExport && (
          <Button onClick={() => props.onExport?.(recordsFile(m))}>{m.t('Export JSON')}</Button>
        )
      }
    >
      <Table model={m} />
    </Collection>
  )
}

export function ImportMapping(props: ImportMappingProps) {
  const { m, mapping, assign } = useImportMapping(props)
  return (
    <Collection
      model={m}
      title="Field mapping"
      tools={
        <div className="ns-grid">
          {fields.map((key) => (
            <label key={key}>
              {m.t(key)}
              <select className="ns-input" value={mapping.get(key) ?? key} onChange={assign(key)}>
                {fields.map((dest) => (
                  <option key={dest} value={dest}>
                    {m.t(dest)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      }
    >
      <Table
        model={m}
        cell={(row, key) => m.display(row, fields.find((dest) => dest === mapping.get(key)) ?? key)}
      />
    </Collection>
  )
}

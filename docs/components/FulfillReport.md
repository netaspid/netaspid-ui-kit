# FulfillReport

Export report / Warehouse and equipment. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Report component reads domain labels and records from profile.

```tsx
import { FulfillReport, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Fulfill', name: "Warehouse and equipment", type: 'delivery',
  measure: "Residue", unit: "pcs.", verb: "Process it",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Selection", "Assembly", "Shipping"],
  records: [
    { id: 'a', name: "Party 2", amount: 12, stage: "Selection", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Set 8", amount: 0, stage: "Assembly", owner: 'B' },
  ],
}
export const example = <FulfillReport profile={profile} onExport={file => console.log(file.content)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<"values" \| "records" \| "stages">>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<"values" \| "records" \| "stages">` |
| `defaultValue` | Optional | `ControlState<"values" \| "records" \| "stages">` |
| `onChange` | Optional | `((next: ControlState<"values" \| "records" \| "stages">) => void)` |
| `onExport` | Optional | `((file: ExportFile) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

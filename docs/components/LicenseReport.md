# LicenseReport

Export report / Subscriptions and licences. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Report component reads domain labels and records from profile.

```tsx
import { LicenseReport, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'License', name: "Subscriptions and licences", type: 'quota',
  measure: "Places", unit: "pcs.", verb: "Designate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Preparation", "Appointed"],
  records: [
    { id: 'a', name: "Studio", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Office", amount: 0, stage: "Preparation", owner: 'B' },
  ],
}
export const example = <LicenseReport profile={profile} onExport={file => console.log(file.content)} onChange={change => console.log(change.activeId, change.detail)} />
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

# LicenseScene

Distribution of licences. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Allocate component reads domain labels and records from profile.

```tsx
import { LicenseScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'License', name: "Subscriptions and licences", type: 'quota',
  measure: "Places", unit: "pcs.", verb: "Designate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Preparation", "Appointed"],
  records: [
    { id: 'a', name: "Studio", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Office", amount: 0, stage: "Preparation", owner: 'B' },
  ],
}
export const example = <LicenseScene profile={profile} capacity={300} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `defaultActiveId` | Optional | `string` |
| `onSelect` | Optional | `((id: string) => void)` |
| `value` | Optional | `WorkflowState` |
| `defaultValue` | Optional | `WorkflowState` |
| `onChange` | Optional | `((next: WorkflowState) => void)` |
| `capacity` | Required | `number` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

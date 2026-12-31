# GarageScene

Record of service. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Schedule component reads domain labels and records from profile.

```tsx
import { GarageScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Garage', name: "Autoservice", type: 'slots',
  measure: "Normal clock", unit: "h", verb: "Designate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Available", "Waiting", "Busy"],
  records: [
    { id: 'a', name: "Box A", amount: 12, stage: "Available", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Box B", amount: 0, stage: "Waiting", owner: 'B' },
  ],
}
export const example = <GarageScene profile={profile} />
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

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

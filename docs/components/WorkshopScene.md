# WorkshopScene

Production assignment. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Transition component reads domain labels and records from profile.

```tsx
import { WorkshopScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Workshop', name: "Production", type: 'flow',
  measure: "Release", unit: "pcs.", verb: "Move forward",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Assembly", "Monitoring", "Release"],
  records: [
    { id: 'a', name: "Node A", amount: 12, stage: "Assembly", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Corps", amount: 0, stage: "Monitoring", owner: 'B' },
  ],
}
export const example = <WorkshopScene profile={profile} />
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

# MunicipalScene

Processing of the city application. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Transition component reads domain labels and records from profile.

```tsx
import { MunicipalScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Municipal', name: "Urban services", type: 'flow',
  measure: "Claimants", unit: "people.", verb: "Translate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Work", "Acceptance"],
  records: [
    { id: 'a', name: "Lighting", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Park", amount: 0, stage: "Work", owner: 'B' },
  ],
}
export const example = <MunicipalScene profile={profile} />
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

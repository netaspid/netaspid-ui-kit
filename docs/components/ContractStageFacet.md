# ContractStageFacet

Stage filter / Contracts. Replace i with the record ID in activeId and use the typed detail field for the edited value. The StageFacet component reads domain labels and records from profile.

```tsx
import { ContractStageFacet, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Contract', name: "Contracts", type: 'review',
  measure: "Volume", unit: "strap.", verb: "Agree",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Project", "Bridging", "Accepted"],
  records: [
    { id: 'a', name: "Rentals", amount: 12, stage: "Project", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Order", amount: 0, stage: "Bridging", owner: 'B' },
  ],
}
export const example = <ContractStageFacet profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<string>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<string>` |
| `defaultValue` | Optional | `ControlState<string>` |
| `onChange` | Optional | `((next: ControlState<string>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

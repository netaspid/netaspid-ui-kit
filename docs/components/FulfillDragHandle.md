# FulfillDragHandle

Stops / Warehouse and equipment. Replace i with the record ID in activeId and use the typed detail field for the edited value. The OrderQueue component reads domain labels and records from profile.

```tsx
import { FulfillDragHandle, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Fulfill', name: "Warehouse and equipment", type: 'delivery',
  measure: "Residue", unit: "pcs.", verb: "Process it",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Selection", "Assembly", "Shipping"],
  records: [
    { id: 'a', name: "Party 2", amount: 12, stage: "Selection", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Set 8", amount: 0, stage: "Assembly", owner: 'B' },
  ],
}
export const example = <FulfillDragHandle profile={profile} options={["Party 2", "Set 8", "Corn 03"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<readonly string[]>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<readonly string[]>` |
| `defaultValue` | Optional | `ControlState<readonly string[]>` |
| `onChange` | Optional | `((next: ControlState<readonly string[]>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

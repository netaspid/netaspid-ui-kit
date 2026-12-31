# SupplyChoiceCards

Regime / Procurement. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ChoiceCards component reads domain labels and records from profile.

```tsx
import { SupplyChoiceCards, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Supply', name: "Procurement", type: 'quota',
  measure: "Volume", unit: "pop.", verb: "Order",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Calculation", "Request", "Ordered"],
  records: [
    { id: 'a', name: "Paper", amount: 12, stage: "Calculation", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Cardboard", amount: 0, stage: "Request", owner: 'B' },
  ],
}
export const example = <SupplyChoiceCards profile={profile} options={["Reserve", "Release"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<string>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<string>` |
| `defaultValue` | Optional | `ControlState<string>` |
| `onChange` | Optional | `((next: ControlState<string>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

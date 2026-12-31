# LicenseChoiceCards

Regime / Subscriptions and licences. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ChoiceCards component reads domain labels and records from profile.

```tsx
import { LicenseChoiceCards, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'License', name: "Subscriptions and licences", type: 'quota',
  measure: "Places", unit: "pcs.", verb: "Designate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Preparation", "Appointed"],
  records: [
    { id: 'a', name: "Studio", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Office", amount: 0, stage: "Preparation", owner: 'B' },
  ],
}
export const example = <LicenseChoiceCards profile={profile} options={["Reserve", "Release"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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

# EquipmentMap

Supply the slot list as value or defaultValue with stable IDs. Optional temperature is in Celsius. Include pathB for slots supporting a second path. Arrow keys move between visible slots. onSelect receives an ID and onChange receives the updated list after identification or path changes.

```tsx
import { EquipmentMap } from 'netaspid-ui-kit'


export const example = <EquipmentMap label="Project" columns={2} defaultValue={[{id:"d",name:"North",status:"online",temperature:25,pathB:true},{id:"s",name:"South",status:"warning",temperature:40,pathB:true}]} onSelect={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Slot[]` |
| `defaultValue` | Optional | `readonly Slot[]` |
| `onChange` | Optional | `((next: readonly Slot[]) => void)` |
| `label` | Required | `string` |
| `columns` | Optional | `number` |
| `onSelect` | Optional | `((id: string) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

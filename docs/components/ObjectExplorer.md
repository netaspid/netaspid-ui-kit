# ObjectExplorer

Pass the storage pools as value or defaultValue. Supply a common unit. Capacity includes reserved space and all volumes. Each new volume must have a unique name within its pool and an integer size that fits in the remaining space. onChange receives a new pool list. onSelect receives the active ID. Use checkboxes or Shift and Ctrl to select pools for comparison.

```tsx
import { ObjectExplorer } from 'netaspid-ui-kit'


export const example = <ObjectExplorer label="Storage" unit="TiB" defaultValue={[{id:"d",name:"North",capacity:80,volumes:[{name:"Data",size:20}]},{id:"s",name:"South",capacity:40,locked:true,volumes:[]}]} onSelect={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Pool[]` |
| `defaultValue` | Optional | `readonly Pool[]` |
| `onChange` | Optional | `((next: readonly Pool[]) => void)` |
| `label` | Required | `string` |
| `unit` | Required | `string` |
| `onSelect` | Optional | `((id: string) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

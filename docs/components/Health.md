# Health

Pass label, devices as shown below. The package exports HealthProps for the full input and callback types.

```tsx
import { Health } from 'netaspid-ui-kit'


export const example = <Health label="Project" devices={[{id:"b",name:"Backup",status:"offline"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `devices` | Required | `readonly Device[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

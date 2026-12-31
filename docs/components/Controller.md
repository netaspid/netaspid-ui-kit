# Controller

Use the Enclosure component. Pass label, devices as shown below. The package exports ControllerProps for the full input and callback types.

```tsx
import { Controller } from 'netaspid-ui-kit'


export const example = <Controller label="Project" devices={[{id:"d",name:"North",status:"online",capacity:80,used:20},{id:"s",name:"South",status:"warning"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `devices` | Required | `readonly Device[]` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

# DeliveryChoice

Use the Segments component. Pass label, options as shown below. The package exports DeliveryChoiceProps for the full input and callback types.

```tsx
import { DeliveryChoice } from 'netaspid-ui-kit'


export const example = <DeliveryChoice label="Project" options={["First","Second"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `options` | Required | `readonly string[]` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

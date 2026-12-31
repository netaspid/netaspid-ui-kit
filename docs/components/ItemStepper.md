# ItemStepper

Use the Measure component. Pass label, defaultValue as shown below. The package exports ItemStepperProps for the full input and callback types.

```tsx
import { ItemStepper } from 'netaspid-ui-kit'


export const example = <ItemStepper label="Project" defaultValue={20} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `name` | Optional | `string` |
| `label` | Required | `string` |
| `min` | Optional | `number` |
| `max` | Optional | `number` |
| `step` | Optional | `number` |
| `unit` | Optional | `string` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

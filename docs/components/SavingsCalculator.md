# SavingsCalculator

Calculation of savings. Use Range with the parameters below. Supply application data and handle the typed callback shown by SavingsCalculatorProps.

```tsx
import { SavingsCalculator } from 'netaspid-ui-kit'


export const example = <SavingsCalculator label="Project" />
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

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

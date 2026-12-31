# EnergyMeter

Use the Meter component. Pass label, value as shown below. The package exports EnergyMeterProps for the full input and callback types.

```tsx
import { EnergyMeter } from 'netaspid-ui-kit'


export const example = <EnergyMeter label="Project" value={42} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `value` | Required | `number` |
| `max` | Optional | `number` |
| `unit` | Optional | `string` |

Removed from this component in 1.0 — `onAction`, `series`.

[Migration guide](../migration.md)

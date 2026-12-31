# Thermostat

Use the Measure component. Pass label, defaultValue as shown below. The package exports ThermostatProps for the full input and callback types.

```tsx
import { Thermostat } from 'netaspid-ui-kit'


export const example = <Thermostat label="Project" defaultValue={20} />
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

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

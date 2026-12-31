# FacetPrice

Price filter. Use Interval with the parameters below. Supply application data and handle the typed callback shown by FacetPriceProps.

```tsx
import { FacetPrice } from 'netaspid-ui-kit'


export const example = <FacetPrice label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `step` | Optional | `number` |
| `name` | Optional | `string` |
| `max` | Optional | `number` |
| `min` | Optional | `number` |
| `disabled` | Optional | `boolean` |
| `unit` | Optional | `string` |
| `value` | Optional | `Bounds` |
| `defaultValue` | Optional | `Bounds` |
| `onChange` | Optional | `((next: Bounds) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

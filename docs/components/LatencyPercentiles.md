# LatencyPercentiles

Percentyls of delay. Use Comparison with the parameters below. Supply application data and handle the typed callback shown by LatencyPercentilesProps.

```tsx
import { LatencyPercentiles } from 'netaspid-ui-kit'


export const example = <LatencyPercentiles label="Project" before="Draft" after="Final" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |
| `label` | Required | `string` |
| `before` | Required | `string` |
| `after` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

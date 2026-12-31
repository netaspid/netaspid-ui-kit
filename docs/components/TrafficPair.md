# TrafficPair

Incoming and Outgoing Traffic. Use Comparison with the parameters below. Supply application data and handle the typed callback shown by TrafficPairProps.

```tsx
import { TrafficPair } from 'netaspid-ui-kit'


export const example = <TrafficPair label="Project" before="Draft" after="Final" />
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

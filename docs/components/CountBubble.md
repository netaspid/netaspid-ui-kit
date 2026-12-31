# CountBubble

Counter report. Use Badge with the parameters below. Supply application data and handle the typed callback shown by CountBubbleProps.

```tsx
import { CountBubble } from 'netaspid-ui-kit'


export const example = <CountBubble children="Project" count={3} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `children` | Required | `ReactNode` |
| `count` | Required | `number` |
| `max` | Optional | `number` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `label`, `options`.

[Migration guide](../migration.md)

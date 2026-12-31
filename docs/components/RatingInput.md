# RatingInput

Estimation by stars. Use Score with the parameters below. Supply application data and handle the typed callback shown by RatingInputProps.

```tsx
import { RatingInput } from 'netaspid-ui-kit'


export const example = <RatingInput label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `label` | Required | `string` |
| `min` | Optional | `number` |
| `max` | Optional | `number` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

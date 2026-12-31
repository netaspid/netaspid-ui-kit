# CheckIn

Confirmation of visit. Use Digits with the parameters below. Supply application data and handle the typed callback shown by CheckInProps.

```tsx
import { CheckIn } from 'netaspid-ui-kit'


export const example = <CheckIn label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `disabled` | Optional | `boolean` |
| `prefix` | Optional | `ReactNode` |
| `name` | Optional | `string` |
| `required` | Optional | `boolean` |
| `validate` | Optional | `((text: string) => string \| undefined)` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `length` | Optional | `number` |
| `keypad` | Optional | `boolean` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

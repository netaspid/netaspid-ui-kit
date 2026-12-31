# PasswordMeter

Password filling scale. Use PasswordStrength with the parameters below. Supply application data and handle the typed callback shown by PasswordMeterProps.

```tsx
import { PasswordMeter } from 'netaspid-ui-kit'


export const example = <PasswordMeter label="Project" score={text => Math.min(100, text.length * 5)} />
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
| `score` | Required | `(text: string) => number` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

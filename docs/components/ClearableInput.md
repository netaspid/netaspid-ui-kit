# ClearableInput

Cleared field. Use TextEntry with the parameters below. Supply application data and handle the typed callback shown by ClearableInputProps.

```tsx
import { ClearableInput } from 'netaspid-ui-kit'


export const example = <ClearableInput label="Project" />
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
| `type` | Optional | `"text" \| "tel" \| "url" \| "email" \| "password"` |
| `pattern` | Optional | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

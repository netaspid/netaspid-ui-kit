# Select

A button opens a list with a separate search field. Enter commits the selected key and returns focus to the button. Use [Autocomplete](Autocomplete.md) for direct typing into the field.

```tsx
import { Select } from 'netaspid-ui-kit'

export const example = <Select label="Period" options={[{ value: 'day', label: 'Day' }]}
  onChange={key => console.log(key)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `name` | Optional | `string` |
| `error` | Optional | `string` |
| `options` | Required | `readonly SelectOptionData[]` |
| `label` | Required | `string` |
| `placeholder` | Optional | `string` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((value: string) => void)` |

[Migration guide](../migration.md)

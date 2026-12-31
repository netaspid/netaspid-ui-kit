# MultiSelect

A searchable list with removable tags. `onChange` receives the full array of selected keys.

```tsx
import { MultiSelect } from 'netaspid-ui-kit'

export const example = <MultiSelect label="Groups" options={[
  { value: 'a', label: 'First' }, { value: 'b', label: 'Second second' },
]} onChange={keys => console.log(keys)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((values: string[]) => void)` |
| `label` | Required | `string` |
| `error` | Optional | `string` |
| `name` | Optional | `string` |
| `disabled` | Optional | `boolean` |
| `placeholder` | Optional | `string` |
| `options` | Required | `readonly SelectOptionData[]` |

[Migration guide](../migration.md)

# ButtonGroup

Choose one option by key. `value` controls selection, `defaultValue` sets the initial key and `onChange` reports the new key.

```tsx
import { ButtonGroup } from 'netaspid-ui-kit'

export const example = <ButtonGroup label="Period" options={[
  { value: 'day', label: 'Day' }, { value: 'week', label: 'Week' },
]} onChange={value => console.log(value)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Required | `readonly ButtonGroupOption[]` |
| `label` | Required | `string` |
| `size` | Optional | `ButtonSize` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((value: string) => void)` |

[Migration guide](../migration.md)

# OptionList

A keyboard-accessible option list. `selected` holds the chosen keys and `onSelect` reports the activated key.

```tsx
import { OptionList } from 'netaspid-ui-kit'

export const example = <OptionList label="Period" options={[{ value: 'day', label: 'Day' }]}
  onSelect={value => console.log(value)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Required | `readonly SelectOptionData[]` |
| `label` | Required | `string` |
| `selected` | Optional | `readonly string[]` |
| `multiple` | Optional | `boolean` |
| `onSelect` | Required | `(value: string) => void` |

[Migration guide](../migration.md)

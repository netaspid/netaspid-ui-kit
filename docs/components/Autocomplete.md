# Autocomplete

Type into the field to filter labels and descriptions. Arrow keys move the highlight. Enter or a click commits the option key through `onChange`. Escape and blur restore the last accepted label. The optional `onInputChange` receives typed text. Form submission uses the selected key.

```tsx
import { Autocomplete } from 'netaspid-ui-kit'

export const example = <Autocomplete label="City" options={[{ value: 'msk', label: 'Moscow' }]}
  name="city" onChange={key => console.log(key)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `id` | Optional | `string` |
| `ref` | Optional | `Ref<HTMLInputElement>` |
| `onInputChange` | Optional | `(text: string) => void` |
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

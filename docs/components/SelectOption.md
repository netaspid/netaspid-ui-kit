# SelectOption

An option with a stable key, label and optional description or icon. `onSelect` receives the key.

```tsx
import { SelectOption } from 'netaspid-ui-kit'

export const example = <div role="listbox" aria-label="Period">
  <SelectOption value="day" label="Day" onSelect={value => console.log(value)} />
</div>
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `selected` | Optional | `boolean` |
| `active` | Optional | `boolean` |
| `id` | Optional | `string` |
| `onSelect` | Optional | `((value: string) => void)` |
| `value` | Required | `string` |
| `label` | Required | `string` |
| `tabIndex` | Optional | `number` |
| `description` | Optional | `string` |
| `icon` | Optional | `IconName` |
| `disabled` | Optional | `boolean` |

[Migration guide](../migration.md)

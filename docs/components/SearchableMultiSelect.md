# SearchableMultiSelect

Search and a few meanings. Use MultiSelect with the parameters below. Supply application data and handle the typed callback shown by SearchableMultiSelectProps.

```tsx
import { SearchableMultiSelect } from 'netaspid-ui-kit'


export const example = <SearchableMultiSelect label="Project" options={[{value:"a",label:"North"}]} />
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

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

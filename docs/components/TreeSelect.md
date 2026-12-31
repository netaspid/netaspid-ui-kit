# TreeSelect

Enclosed list. Use TreeNavigation with the parameters below. Supply application data and handle the typed callback shown by TreeSelectProps.

```tsx
import { TreeSelect } from 'netaspid-ui-kit'


export const example = <TreeSelect label="Project" items={[{id:"a",label:"First"},{id:"b",label:"Second"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `label` | Required | `string` |
| `items` | Required | `readonly Node[]` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

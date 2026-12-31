# QueryEditor

Fragments of the request. Use Tokens with the parameters below. Supply application data and handle the typed callback shown by QueryEditorProps.

```tsx
import { QueryEditor } from 'netaspid-ui-kit'


export const example = <QueryEditor label="Project" options={["First", "Second"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `options` | Optional | `readonly string[]` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

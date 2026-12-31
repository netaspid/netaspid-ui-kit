# LoadMore

Reloading. Use Feed with the parameters below. Supply application data and handle the typed callback shown by LoadMoreProps.

```tsx
import { LoadMore } from 'netaspid-ui-kit'


export const example = <LoadMore label="Project" options={["First", "Second"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `options` | Required | `readonly string[]` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

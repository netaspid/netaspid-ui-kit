# KnowledgeSite

Pass articles as shown below. The package exports KnowledgeSiteProps for the full input and callback types.

```tsx
import { KnowledgeSite } from 'netaspid-ui-kit'


export const example = <KnowledgeSite articles={[{id:"a",title:"North",description:"Materials"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |
| `articles` | Required | `readonly Article[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

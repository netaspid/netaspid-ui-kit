# AppShell

Annex frame. Supply application data and handle the typed callback shown by AppShellProps.

```tsx
import { AppShell } from 'netaspid-ui-kit'


export const example = <AppShell label="Project" items={[{id:"a",label:"First"},{id:"b",label:"Second"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `items` | Required | `readonly { id: string; label: string; content?: ReactNode; }[]` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `children` | Optional | `ReactNode` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

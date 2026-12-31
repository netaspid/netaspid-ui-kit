# DesktopShell

Pass apps as shown below. The package exports DesktopShellProps for the full input and callback types.

```tsx
import { DesktopShell } from 'netaspid-ui-kit'


export const example = <DesktopShell apps={[{id:"notes",name:"Notes",content:"Today"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |
| `apps` | Required | `readonly { id: string; name: string; content: ReactNode; }[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

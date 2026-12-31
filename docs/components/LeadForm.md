# LeadForm

Pass label, onSend as shown below. The package exports LeadFormProps for the full input and callback types.

```tsx
import { LeadForm } from 'netaspid-ui-kit'

declare function send(email: string, signal: AbortSignal): Promise<void>
export const example = <LeadForm label="Project" onSend={send} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `onSend` | Required | `(email: string, signal: AbortSignal) => Promise<void>` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)

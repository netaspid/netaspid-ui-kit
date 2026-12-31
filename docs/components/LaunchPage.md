# LaunchPage

Pass plans, onSend as shown below. The package exports LaunchPageProps for the full input and callback types.

```tsx
import { LaunchPage } from 'netaspid-ui-kit'

declare function send(email: string, plan: string, signal: AbortSignal): Promise<void>
export const example = <LaunchPage plans={[{id:"p",name:"Paper",price:10}]} onSend={send} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `plans` | Required | `readonly Product[]` |
| `onSend` | Required | `(email: string, planId: string, signal: AbortSignal) => Promise<void>` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)

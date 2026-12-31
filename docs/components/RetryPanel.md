# RetryPanel

Retry an operation. Use Run with the parameters below. Supply application data and handle the typed callback shown by RetryPanelProps.

```tsx
import { RetryPanel } from 'netaspid-ui-kit'

declare function load(signal: AbortSignal): Promise<void>
export const example = <RetryPanel label="Project" onRun={signal => load(signal)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `onRun` | Required | `(signal: AbortSignal) => void \| Promise<void>` |
| `disabled` | Optional | `boolean` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)

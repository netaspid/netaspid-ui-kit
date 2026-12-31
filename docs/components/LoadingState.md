# LoadingState

Loading. Use Run with the parameters below. Supply application data and handle the typed callback shown by LoadingStateProps.

```tsx
import { LoadingState } from 'netaspid-ui-kit'

declare function load(signal: AbortSignal): Promise<void>
export const example = <LoadingState label="Project" onRun={signal => load(signal)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `onRun` | Required | `(signal: AbortSignal) => void \| Promise<void>` |
| `disabled` | Optional | `boolean` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

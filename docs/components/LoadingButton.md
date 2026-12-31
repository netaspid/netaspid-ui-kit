# LoadingButton

Waiting button. Use Run with the parameters below. Supply application data and handle the typed callback shown by LoadingButtonProps.

```tsx
import { LoadingButton } from 'netaspid-ui-kit'

declare function load(signal: AbortSignal): Promise<void>
export const example = <LoadingButton label="Project" onRun={signal => load(signal)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `onRun` | Required | `(signal: AbortSignal) => void \| Promise<void>` |
| `disabled` | Optional | `boolean` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)

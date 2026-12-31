# Rebuild

Pass progress and running from your application. Continue calls onContinue once and keeps focus while the operation is pending. A rejected request enables Retry. initialState and onAction still support existing callers.

```tsx
import { Rebuild } from 'netaspid-ui-kit'


export const example = <Rebuild label="Project" progress={50} onAction={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Optional | `string` |
| `progress` | Optional | `number` |
| `running` | Optional | `boolean` |
| `initialState` | Optional | `Partial<RebuildState>` |
| `onContinue` | Optional | `((signal: AbortSignal) => void \| Promise<void>)` |
| `onAction` | Optional | `((command: "rebuild") => void)` |

Removed from this component in 1.0 — `onChange`.

[Migration guide](../migration.md)

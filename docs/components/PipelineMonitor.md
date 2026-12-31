# PipelineMonitor

Pass steps, run as shown below. The package exports PipelineMonitorProps for the full input and callback types.

```tsx
import { PipelineMonitor } from 'netaspid-ui-kit'

declare function run(step: string, signal: AbortSignal): Promise<void>
export const example = <PipelineMonitor steps={["Build","Test"]} run={run} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `steps` | Required | `readonly string[]` |
| `run` | Required | `(step: string, signal: AbortSignal) => Promise<void>` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)

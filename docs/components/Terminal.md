# Terminal

Pass label, execute as shown below. The package exports TerminalProps for the full input and callback types.

```tsx
import { Terminal } from 'netaspid-ui-kit'

declare function execute(command: string, signal: AbortSignal): Promise<string>
export const example = <Terminal label="Project" execute={execute} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `execute` | Required | `(command: string, signal: AbortSignal) => Promise<string>` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)

# DemoRequest

Application for consultation. Use Repeater with the parameters below. Supply application data and handle the typed callback shown by DemoRequestProps.

```tsx
import { DemoRequest } from 'netaspid-ui-kit'


export const example = <DemoRequest label="Project" defaultValue={["North"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |
| `label` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

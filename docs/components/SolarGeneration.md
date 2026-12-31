# SolarGeneration

Panel generation. Use Comparison with the parameters below. Supply application data and handle the typed callback shown by SolarGenerationProps.

```tsx
import { SolarGeneration } from 'netaspid-ui-kit'


export const example = <SolarGeneration label="Project" before="Draft" after="Final" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |
| `label` | Required | `string` |
| `before` | Required | `string` |
| `after` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

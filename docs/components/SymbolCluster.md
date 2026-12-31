# SymbolCluster

Icon with a sign. Use Icons with the parameters below. Supply application data and handle the typed callback shown by SymbolClusterProps.

```tsx
import { SymbolCluster } from 'netaspid-ui-kit'


export const example = <SymbolCluster label="Project" icons={["check","close"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `IconName` |
| `defaultValue` | Optional | `IconName` |
| `onChange` | Optional | `((next: IconName) => void)` |
| `label` | Required | `string` |
| `icons` | Required | `readonly IconName[]` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)

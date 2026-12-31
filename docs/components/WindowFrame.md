# WindowFrame

Pass label, children as shown below. The package exports WindowFrameProps for the full input and callback types.

```tsx
import { WindowFrame } from 'netaspid-ui-kit'


export const example = <WindowFrame label="Project" children="Contents" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `children` | Required | `ReactNode` |
| `onClose` | Optional | `(() => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

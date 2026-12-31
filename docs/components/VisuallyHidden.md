# VisuallyHidden

Provide noninteractive accessible text as children. The content stays available to screen readers without occupying layout space.

```tsx
import { VisuallyHidden } from 'netaspid-ui-kit'


export const example = <VisuallyHidden children="Additional context" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `children` | Required | `ReactNode` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `label`, `options`.

[Migration guide](../migration.md)

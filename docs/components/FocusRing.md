# FocusRing

Pass a focusable child. The outline follows focus within the group.

```tsx
import { FocusRing } from 'netaspid-ui-kit'


export const example = <FocusRing children={<button type="button">Project</button>} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `children` | Required | `ReactNode` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `label`.

[Migration guide](../migration.md)

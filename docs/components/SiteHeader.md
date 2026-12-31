# SiteHeader

Use the TopBar component. Pass label, children as shown below. The package exports SiteHeaderProps for the full input and callback types.

```tsx
import { SiteHeader } from 'netaspid-ui-kit'


export const example = <SiteHeader label="Project" children="Contents" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `children` | Optional | `ReactNode` |

Removed from this component in 1.0 — `onAction`, `onNavigate`.

[Migration guide](../migration.md)

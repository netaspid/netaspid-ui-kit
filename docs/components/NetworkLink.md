# NetworkLink

Use the Topology component. Pass label, links as shown below. The package exports NetworkLinkProps for the full input and callback types.

```tsx
import { NetworkLink } from 'netaspid-ui-kit'


export const example = <NetworkLink label="Project" links={[{id:"a",from:"East",to:"West",speed:12,online:true}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |
| `label` | Required | `string` |
| `links` | Required | `readonly Path[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

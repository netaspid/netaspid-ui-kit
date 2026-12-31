# Volume

Use the DeviceInfo component. Pass device as shown below. The package exports VolumeProps for the full input and callback types.

```tsx
import { Volume } from 'netaspid-ui-kit'


export const example = <Volume device={{id:"d",name:"North",status:"online",capacity:80,used:20}} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `device` | Required | `Device` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

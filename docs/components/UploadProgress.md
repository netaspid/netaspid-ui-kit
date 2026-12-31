# UploadProgress

Pass the file IDs, names, transferred bytes and total sizes. Failed transfers can be retried. The callbacks receive the file ID.

```tsx
import { UploadProgress } from 'netaspid-ui-kit'


export const example = <UploadProgress label="Uploads" files={[{id:"a",name:"North",bytes:2,total:8},{id:"b",name:"South",bytes:4,total:12,failed:true}]} onCancel={data => console.log(data)} onRetry={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `files` | Required | `readonly Upload[]` |
| `onCancel` | Optional | `((id: string) => void)` |
| `onRetry` | Optional | `((id: string) => void)` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)

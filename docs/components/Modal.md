# Modal

Modal window. Supply application data and handle the typed callback shown by ModalProps.

```tsx
import { Modal } from 'netaspid-ui-kit'


export const example = <Modal label="Project" children="Details" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `children` | Required | `ReactNode` |
| `side` | Optional | `boolean` |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

# DashboardStudio

Replace the initial snapshot with a serializable layout including panel IDs and the time interval in minutes. renderPanel supplies live content. The layout supports drag and drop, keyboard reordering, editing, size changes, hiding and history. onExport receives a JSON file descriptor.

```tsx
import { DashboardStudio } from 'netaspid-ui-kit'


export const example = <DashboardStudio label="Project" defaultValue={{minutes:60,panels:[{id:"p",title:"North"},{id:"q",title:"South"}]}} renderPanel={(panel,minutes) => <span>{panel.id} · {minutes}</span>} onExport={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `Layout` |
| `defaultValue` | Optional | `Layout` |
| `onChange` | Optional | `((next: Layout) => void)` |
| `label` | Required | `string` |
| `renderPanel` | Required | `(panel: Panel, minutes: number) => ReactNode` |
| `onExport` | Optional | `((file: ExportFile) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`, `series`.

[Migration guide](../migration.md)

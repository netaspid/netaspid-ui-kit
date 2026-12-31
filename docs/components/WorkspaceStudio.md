# WorkspaceStudio

Supply the profiles as value or defaultValue. Assign an ID and name to each profile. Select a theme accent with locked, and show the shortcut preview with detail. Size, corner radius and height use pixels. Import expects an array of profiles with unique IDs. Save commits the draft. Cancel discards it. onExport returns a JSON file descriptor.

```tsx
import { WorkspaceStudio } from 'netaspid-ui-kit'


export const example = <WorkspaceStudio label="Project" defaultValue={[{id:"p",name:"North",style:"minimal",theme:"light",accent:"#145bfa",size:14,radius:8,height:32,locked:false,detail:true,keys:"Ctrl+K"}]} onExport={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Profile[]` |
| `defaultValue` | Optional | `readonly Profile[]` |
| `onChange` | Optional | `((next: readonly Profile[]) => void)` |
| `label` | Required | `string` |
| `onExport` | Optional | `((file: ExportFile) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

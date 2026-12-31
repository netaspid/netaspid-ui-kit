# ContextMenu

Use items with stable values and pass onSelect. Right click, activate the trigger or press Shift+F10 to open the menu. Arrow keys move between enabled actions. Escape returns focus to the trigger.

```tsx
import { ContextMenu } from 'netaspid-ui-kit'


export const example = <ContextMenu label="Project" items={[{value:"a",label:"First"},{value:"b",label:"Second"}]} onSelect={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `items` | Required | `readonly MenuItem[]` |
| `onSelect` | Required | `(id: string) => void` |
| `disabled` | Optional | `boolean` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

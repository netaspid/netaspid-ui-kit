# RoomCard

Pass room, onChange as shown below. The package exports RoomCardProps for the full input and callback types.

```tsx
import { RoomCard } from 'netaspid-ui-kit'


export const example = <RoomCard room={{id:"a",name:"North",temperature:21,light:false,blinds:50}} onChange={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `room` | Required | `Room` |
| `onChange` | Required | `(room: Room) => void` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

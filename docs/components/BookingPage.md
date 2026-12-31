# BookingPage

Booking choices. Use CalendarDay with the parameters below. Supply application data and handle the typed callback shown by BookingPageProps.

```tsx
import { BookingPage } from 'netaspid-ui-kit'


export const example = <BookingPage label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `label` | Required | `string` |
| `disabled` | Optional | `boolean` |
| `min` | Optional | `string` |
| `max` | Optional | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)

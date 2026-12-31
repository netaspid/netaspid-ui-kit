# Account

Pass name and notifications together in value or defaultValue. initialState remains available for initial values. A change emits the complete account.

```tsx
import { Account } from 'netaspid-ui-kit'


export const example = <Account defaultValue={{ name: "Anna", notifications: false }} onChange={account => console.log(account.name)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `initialState` | Optional | `Partial<AccountValue>` |
| `avatarUrl` | Optional | `string` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `AccountValue` |
| `defaultValue` | Optional | `AccountValue` |
| `onChange` | Optional | `((next: AccountValue) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)

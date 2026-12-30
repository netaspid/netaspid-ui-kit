# SideMenuGroups

Enclosed menu. `onChange` reports the local control state.

```tsx
import { SideMenuGroups } from 'netaspid-ui-kit'

export const example = (
  <SideMenuGroups
    label={"Settings"}
    options={["Profile","Access","Notifications","Language"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

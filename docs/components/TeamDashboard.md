# TeamDashboard

Team dashboard. `vals` holds the current input values.

```tsx
import { TeamDashboard } from 'netaspid-ui-kit'

export const example = (
  <TeamDashboard
    label={"Team"}
    options={["Active","New","Invitations"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

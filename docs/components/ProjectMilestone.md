# ProjectMilestone

Project milestones. `onChange` reports the local control state.

```tsx
import { ProjectMilestone } from 'netaspid-ui-kit'

export const example = (
  <ProjectMilestone
    label={"Version 2"}
    options={["Plan","Showdown","Launch"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

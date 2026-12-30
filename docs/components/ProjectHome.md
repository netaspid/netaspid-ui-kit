# ProjectHome

Project space. `onChange` reports the local control state.

```tsx
import { ProjectHome } from 'netaspid-ui-kit'

export const example = (
  <ProjectHome
    label={"Plan"}
    options={["Current","Closed","Delayed"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

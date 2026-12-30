# ProjectSwitcher

Project switcher. `onChange` reports the selected index in `i`.

```tsx
import { ProjectSwitcher } from 'netaspid-ui-kit'

export const example = (
  <ProjectSwitcher
    label={"Team"}
    options={["Media","Platform","Sales"]}
    onChange={state => console.log(state)}
  />
)
```

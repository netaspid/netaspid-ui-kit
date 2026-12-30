# LoadMore

Reloading. `onChange` reports the local control state.

```tsx
import { LoadMore } from 'netaspid-ui-kit'

export const example = (
  <LoadMore
    label={"Recent material"}
    options={["Announcements","Updates","Events","Reviews","Cases"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

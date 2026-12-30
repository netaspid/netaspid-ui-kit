# QuickLinks

Quick links. `onChange` reports the local control state.

```tsx
import { QuickLinks } from 'netaspid-ui-kit'

export const example = (
  <QuickLinks
    label={"Chosen"}
    options={["star","calendar","folder","chart-area"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

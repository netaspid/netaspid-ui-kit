# SiteMap

Partition map. `onChange` reports the local control state.

```tsx
import { SiteMap } from 'netaspid-ui-kit'

export const example = (
  <SiteMap
    label={"Portal"}
    options={["Mainstream","Blog","Authors","Assistance"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

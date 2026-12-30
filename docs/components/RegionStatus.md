# RegionStatus

Status of regions. `onChange` reports the local control state.

```tsx
import { RegionStatus } from 'netaspid-ui-kit'

export const example = (
  <RegionStatus
    label={"Points"}
    options={["Moscow","Samara","Omsk"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

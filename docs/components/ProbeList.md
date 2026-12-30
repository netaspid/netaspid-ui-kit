# ProbeList

Network tests. `onChange` reports the local control state.

```tsx
import { ProbeList } from 'netaspid-ui-kit'

export const example = (
  <ProbeList
    label={"Answers"}
    options={["Edge","API","CDN"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

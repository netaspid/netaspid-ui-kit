# PageJumper

Number crossing. `onChange` reports the local control state.

```tsx
import { PageJumper } from 'netaspid-ui-kit'

export const example = (
  <PageJumper
    label={"Page"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

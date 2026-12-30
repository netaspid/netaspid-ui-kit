# DateSegments

Parts of date. `onChange` reports the local control state.

```tsx
import { DateSegments } from 'netaspid-ui-kit'

export const example = (
  <DateSegments
    label={"A month"}
    options={["Jan","Feb","Mar","Apr","May","Jun"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

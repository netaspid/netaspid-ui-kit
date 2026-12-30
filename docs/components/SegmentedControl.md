# SegmentedControl

Segments of selection. `onChange` reports the selected index in `i`.

```tsx
import { SegmentedControl } from 'netaspid-ui-kit'

export const example = (
  <SegmentedControl
    label={"Period"}
    options={["Day","Week","A month"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

# AlignmentGroup

Alignment. `onChange` reports the selected index in `i`.

```tsx
import { AlignmentGroup } from 'netaspid-ui-kit'

export const example = (
  <AlignmentGroup
    label={"Axis"}
    options={["left","grid","right"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

# MotionTimeline

Movement. `onChange` reports the local control state.

```tsx
import { MotionTimeline } from 'netaspid-ui-kit'

export const example = (
  <MotionTimeline
    label={"Corridor"}
    options={["18","19","20","21","22"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

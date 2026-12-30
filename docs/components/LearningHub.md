# LearningHub

Training. `onChange` reports the local control state.

```tsx
import { LearningHub } from 'netaspid-ui-kit'

export const example = (
  <LearningHub
    label={"My courses"}
    options={["Engineering","Design","Management"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

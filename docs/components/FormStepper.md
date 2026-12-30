# FormStepper

Steps of form. `vals` holds the current input values.

```tsx
import { FormStepper } from 'netaspid-ui-kit'

export const example = (
  <FormStepper
    label={"Contact"}
    options={["Name","Role","Review"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

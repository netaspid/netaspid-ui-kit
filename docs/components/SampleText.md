# SampleText

Saturation of the text. `onChange` reports the local control state.

```tsx
import { SampleText } from 'netaspid-ui-kit'

export const example = (
  <SampleText
    label={"Design | 042"}
    options={["400","700"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

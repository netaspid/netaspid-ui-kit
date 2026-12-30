# LinkPreview

Icon reference. `onAction` reports the command. `x` tracks activation.

```tsx
import { LinkPreview } from 'netaspid-ui-kit'

export const example = (
  <LinkPreview
    label={"External resource"}
    options={["link"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

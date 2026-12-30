# FileTypePicker

File format. `onChange` reports the selected index in `i`.

```tsx
import { FileTypePicker } from 'netaspid-ui-kit'

export const example = (
  <FileTypePicker
    label={"Export"}
    options={["CSV","JSON","SVG","PDF"]}
    onChange={state => console.log(state)}
  />
)
```

# LocalizationPreview

Language options. `onChange` reports the selected index in `i`.

```tsx
import { LocalizationPreview } from 'netaspid-ui-kit'

export const example = (
  <LocalizationPreview
    label={"Version"}
    options={["Russian","English","中文"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

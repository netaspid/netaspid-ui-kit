# AudioChapter

Record chapters. `onChange` reports the local control state.

```tsx
import { AudioChapter } from 'netaspid-ui-kit'

export const example = (
  <AudioChapter
    label={"Head"}
    options={["01","02","03","04","05"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

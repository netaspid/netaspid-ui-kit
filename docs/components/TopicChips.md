# TopicChips

Topics of publications. `onChange` reports the selected indices in `set`.

```tsx
import { TopicChips } from 'netaspid-ui-kit'

export const example = (
  <TopicChips
    label={"Tape"}
    options={["Science","Cities","Design"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

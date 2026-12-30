# OptionList

A keyboard-accessible option list. `selected` holds the chosen keys and `onSelect` reports the activated key.

```tsx
import { OptionList } from 'netaspid-ui-kit'

export const example = <OptionList label="Period" options={[{ value: 'day', label: 'Day' }]}
  onSelect={value => console.log(value)} />
```

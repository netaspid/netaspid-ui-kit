# Radio

Provide a label and native input attributes. Give alternatives the same name and distinct values. Read the selected value from `event.target.value` in the change handler.

[Props and types](../../src/Radio.tsx)

## Usage

```tsx
import { Radio } from 'netaspid-ui-kit'

export const example = <Radio name="period" value="day" label="Day" onChange={event => console.log(event.target.value)} />
```

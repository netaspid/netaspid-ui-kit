# PromoCode

**Promo code** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { PromoCode } from 'netaspid-ui-kit'

export const example = (
  <PromoCode
    promotion={{ code: 'WELCOME', percent: 10 }}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`promotion?: { code: string, percent: number }` sets a code of up to 24 characters and a discount from 0 to 100 percent. Matching ignores case and leading or trailing whitespace.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

On submission, `onChange` receives `promo: boolean` and `bad: boolean`. The discount appears next to the input.

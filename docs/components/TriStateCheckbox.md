# TriStateCheckbox

**Three-position flag** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { TriStateCheckbox } from 'netaspid-ui-kit'

export const example = (
  <TriStateCheckbox
    label={"Access to departments"}
    options={["North","East","Centre"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`label?: string` sets the label. The default is “Access to departments”.

`options?: readonly string[]` sets values by position. Keep the order, number and purpose of the entries shown in the example. Depending on the component, entries can be labels, numeric strings or icon names.

`initialState?: Record<string, unknown>` overrides the built-in initial state. Changing an input reference recreates the instance. Use stable references to preserve selection.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

The initial snapshot includes indices `i: 0` and `k: 0`, quantity `q: 1`, toggle `x: false`, selection `set: [0]`, input values `vals: {}` and `items: null`. Each action updates its own fields.

`onAction?(command: string)` receives the command identifier on activation. Examples include `selectAll`, `set:0`.

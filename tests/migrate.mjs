import { migrate } from '../scripts/migrate.mjs'
import assert from 'node:assert/strict'
const start = "import {QuantityStepper as Qty, ToggleButton} from 'netaspid-ui-kit'\n"
const before =
  start +
  'export const view=<><Qty label="x" initialState={{q:0}}/><ToggleButton label="x" initialState={{x:false}}/></>'
const after =
  start +
  'export const view=<><Qty label="x" defaultValue={0}/><ToggleButton label="x" defaultValue={false}/></>'
assert.equal(migrate(before), after)
assert.equal(migrate(after), after)
for (const declaration of [
  '<Qty value={2} initialState={{q:0}}/>',
  '<Qty initialState={{q:0,x:true}}/>',
  '<Qty initialState={{q:get()}}/>',
  '<Qty {...other} initialState={{q:0}}/>',
  '<Other initialState={{q:1}}/>',
]) {
  const input = start + 'export const view=' + declaration
  assert.equal(migrate(input), input)
}

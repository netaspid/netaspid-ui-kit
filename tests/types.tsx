import { createRef } from 'react'
import {
  Autocomplete,
  Select,
  Account,
  Button,
  DataGrid,
  CheckoutFlow,
  Icon,
  RobotAnomalyMap,
  type DomainProfile,
} from '../src'

declare const profile: DomainProfile
export const valid = [
  <Autocomplete
    label="City"
    options={[]}
    ref={createRef<HTMLInputElement>()}
    onInputChange={(text) => text.toLowerCase()}
  />,
  <Button ref={createRef<HTMLButtonElement>()} type="submit" form="checkout" />,
  <Account value={{ name: '', notifications: false }} />,
  <RobotAnomalyMap profile={profile} onChange={(value) => value.detail.toUpperCase()} />,
]
export const invalid = [
  // @ts-expect-error Only the editable field exposes text input changes.
  <Select label="City" options={[]} onInputChange={() => {}} />,
  // @ts-expect-error A selected key is a string.
  <Autocomplete label="City" options={[]} value={42} />,
  // @ts-expect-error The controlled account must include the switch value.
  <Account value={{ name: 'Anna' }} />,
  // @ts-expect-error Rows require stable string IDs.
  <DataGrid rows={[{ id: 2 }]} />,
  // @ts-expect-error The order handler must report completion.
  <CheckoutFlow currency="USD" onOrder={() => true} />,
  // @ts-expect-error Unknown icon names are rejected.
  <Icon name="unlisted-glyph" />,
]

import { Button } from '../base/actions/Button'
import { HistoryButtons } from '../controls/HistoryButtons'
import { useLocale } from '../locale/useLocale'
import type { AccessMatrixProps } from './types'
import { useAccessMatrix } from './useAccessMatrix'

export function AccessMatrix(props: AccessMatrixProps) {
  const { roles, permissions } = props
  const { h, draft, set, permissionFor, save } = useAccessMatrix(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <div className="ns-scroll">
        <table>
          <caption>{t('Access policy')}</caption>
          <thead>
            <tr>
              <th>{t('Action')}</th>
              {roles.map((role) => (
                <th key={role}>{role}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission}>
                <th scope="row">{permission}</th>
                {roles.map((role) => {
                  const { item, rule, enabled, toggle } = permissionFor(role, permission)
                  return (
                    <td key={role}>
                      <Button
                        disabled={item?.locked}
                        variant="secondary"
                        aria-label={[
                          role,
                          permission,
                          t(rule) + ' · ' + t(enabled ? 'Allowed' : 'Denied'),
                        ].join(', ')}
                        onClick={toggle}
                      >
                        {t(rule)} · {t(enabled ? 'Allowed' : 'Denied')}
                      </Button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="ns-row">
        <Button disabled={!draft} onClick={save}>
          {t('Apply')}
        </Button>
        <Button disabled={!draft} onClick={() => set(undefined)}>
          {t('Cancel')}
        </Button>
        <HistoryButtons history={h} disabled={!!draft} />
      </div>
    </section>
  )
}

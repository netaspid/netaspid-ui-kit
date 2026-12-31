import { useState } from 'react'
import { useFileSelection } from '../hooks/useFileSelection'
import { useHistory } from '../hooks/useHistory'
import { useRequest } from '../hooks/useRequest'
import type { Profile, WorkspaceStudioProps } from './types'
import { isWorkspace } from './workspace'

export function useWorkspaceStudio(props: WorkspaceStudioProps) {
  const { onExport } = props
  const history = useHistory<readonly Profile[]>(props, [])
  const [id, select] = useState<string>()
  const [draft, setDraft] = useState<readonly Profile[]>()
  const items = draft ?? history.present
  const request = useRequest<File>(async (file, signal) => {
    const data: unknown = JSON.parse(await file.text())
    if (!isWorkspace(data)) throw Error()
    if (!signal.aborted) {
      setDraft(data)
      select(data[0].id)
    }
  })
  const pending = request.status === 'pending'
  const profile = items.find((item) => item.id === id) ?? items[0]
  function update(patch: Partial<Profile>) {
    setDraft(items.map((p) => (p === profile ? { ...p, ...patch } : p)))
  }
  const picker = useFileSelection(([file]) => void request.submit(file))
  const exportWorkspaces = () =>
    onExport?.({ name: 'workspaces.json', type: 'application/json', content: JSON.stringify(items) })
  const toggleLock = (e: React.ChangeEvent<HTMLInputElement>) => update({ locked: e.target.checked })
  const setAccent = (e: React.ChangeEvent<HTMLInputElement>) => update({ accent: e.target.value })
  const toggleDetail = (e: React.ChangeEvent<HTMLInputElement>) => update({ detail: e.target.checked })
  const save = () => {
    history.commit(items)
    setDraft(undefined)
  }
  const cancel = () => {
    request.cancel()
    setDraft(undefined)
  }
  return {
    history,
    select,
    draft,
    items,
    request,
    pending,
    profile,
    update,
    picker,
    exportWorkspaces,
    toggleLock,
    setAccent,
    toggleDetail,
    save,
    cancel,
  }
}

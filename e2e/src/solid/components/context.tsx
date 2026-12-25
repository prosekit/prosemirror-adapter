import { createContext, createSignal, onSettled, useContext } from 'solid-js'
import type { Accessor, ParentComponent } from 'solid-js'

import { getNow } from '../../shared/utils'

const ExtraContext = createContext<Accessor<string>>()

export const ExtraContextProvider: ParentComponent = (props) => {
  const [now, setNow] = createSignal('')

  onSettled(() => {
    const id = setInterval(() => {
      setNow(getNow())
    }, 1000)
    return () => clearInterval(id)
  })

  return <ExtraContext value={now}>{props.children}</ExtraContext>
}

export function useExtraContext(): Accessor<string> {
  return useContext(ExtraContext)
}

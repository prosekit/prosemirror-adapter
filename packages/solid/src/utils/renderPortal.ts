import { dynamic, Portal, type JSX, type ValidComponent } from '@solidjs/web'
import { createComponent, type Context } from 'solid-js'

export function renderPortal<T>(
  mount: Element,
  context: Context<T>,
  value: T,
  component: ValidComponent,
): JSX.Element {
  const UserComponent = dynamic(() => component, { static: true })

  return createComponent(Portal, {
    mount,
    get children() {
      return createComponent(context, {
        value,
        get children() {
          return createComponent(UserComponent, {})
        },
      })
    },
  })
}

import type { CorePluginViewSpec } from '@prosemirror-adapter/core'
import { CorePluginView } from '@prosemirror-adapter/core'
import type { JSX } from '@solidjs/web'
import { createSignal, type Setter } from 'solid-js'

import type { SolidRenderer } from '../SolidRenderer'
import { renderPortal } from '../utils/renderPortal'

import type { PluginViewContext, PluginViewContextProps } from './pluginViewContext'
import { pluginViewContext } from './pluginViewContext'
import type { SolidPluginViewComponent } from './SolidPluginViewOptions'

export class SolidPluginView
  extends CorePluginView<SolidPluginViewComponent>
  implements SolidRenderer<PluginViewContext>
{
  context: PluginViewContext

  private setContext: Setter<PluginViewContextProps>

  constructor(spec: CorePluginViewSpec<SolidPluginViewComponent>) {
    super(spec)
    const [context, setContext] = createSignal<PluginViewContextProps>(
      {
        view: this.view,
        prevState: this.prevState,
      },
      { ownedWrite: true },
    )
    this.context = context
    this.setContext = setContext
  }

  updateContext = () => {
    this.setContext(() => ({
      view: this.view,
      prevState: this.prevState,
    }))
  }

  render = (): JSX.Element => {
    return renderPortal(this.root, pluginViewContext, this.context, this.component)
  }
}

import type { App } from 'vue'

import Aura from '@primeuix/themes/aura'
import PrimeVue from 'primevue/config'

import Button from 'primevue/button'
import Card from 'primevue/card'
import Divider from 'primevue/divider'
import DataView from 'primevue/dataview'
import InputNumber from 'primevue/inputnumber'

export function primevueModules(app: App): void {
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: '.my-app-dark',
      },
    },
  })
  app.component('Button', Button)
  app.component('Card', Card)
  app.component('Divider', Divider)
  app.component('DataView', DataView)
  app.component('InputNumber', InputNumber)
}

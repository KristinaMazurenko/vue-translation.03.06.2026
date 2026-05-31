import { createApp } from 'vue'
import App from './App.vue'
import translatePlugin from './translatePlugin.vue'

const app = createApp(App)

app.use(translatePlugin, {
  ru: {
    title: 'Как работают плагины во Vue',
    button: 'Переключить язык'
  },
  en: {
    title: 'How plugins work in Vue',
    button: 'Toggle language'
  }
})

app.mount('#app')
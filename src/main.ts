import { createApp } from 'vue'
import { createPinia } from 'pinia'
// @ts-ignore
import App from './App.vue'
// @ts-ignore
import router from './router'
// @ts-ignore
import { vCan } from './directives/can'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.directive('can', vCan)

app.mount('#app')
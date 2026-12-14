import '@/design-system/tokens.css'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { configureContainer, createBrowserContainer } from './app/container'
import router from './router'

configureContainer(createBrowserContainer())

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

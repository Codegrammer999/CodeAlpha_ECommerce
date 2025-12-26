import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import Toast from "vue-toastification";

createApp(App)
    .use(router)
    .use(createPinia())
    .use(Toast)
    .mount('#app')

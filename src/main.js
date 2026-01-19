// import './assets/main.css'

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.min.js";
import 'datatables.net-bs5/css/dataTables.bootstrap5.min.css';
// import '@/assets/custom-bootstrap.scss'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { useCartStore } from './stores/cart'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')

const cart = useCartStore()
cart.loadCart()
import {createRouter, createWebHistory} from "vue-router";


// route modules
import authRoutes from './routes/auth'
import productRoutes from './routes/products'
import cartRoutes from './routes/cart'
import orderRoutes from './routes/orders'

// root-level views
import HomeView from '@/views/HomeView.vue'
import {useAuthStore} from "@/stores/auth.js";
import CategoryView from "@/views/admin/CategoryView.vue";

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView,
        meta: { requiresAuth: false }

    },
    {
        path: '/admin/categories',
        name: 'admin-categories',
        component: CategoryView,
        meta: { requiresAuth: true, role: 'ADMIN' }
    },

    ...authRoutes,
    ...productRoutes,
    ...cartRoutes,
    ...orderRoutes

]

// const router = createRouter({
//     history: createWebHistory(),
//     routes
// })

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();
    const isLoggedIn = authStore.isLoggedIn;

    if  (to.meta.requiresAuth && !isLoggedIn) {
        next({ name: 'login' });
    } else if (!to.meta.requiresAuth && isLoggedIn && ['login', 'register'].includes(to.name)) {
        next({ name: 'home' });
    } else {
        next();
    }
});

export default router
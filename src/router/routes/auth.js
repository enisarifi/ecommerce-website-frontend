import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'

export default [
    {
        path: '/login',
        name: 'login',
        component: LoginView,
        meta: { requiresAuth: false }
    },
    {
        path: '/register',
        name: 'register',
        component: RegisterView,
        meta: { requiresAuth: false }
    }
]

//admin@exmaple.com
//admin123

//florent@gmale.com
//florent123

//ylliB@gmail.com
//ylli123

//gent@gmail.com
//gent123




import ProfileView from '@/views/user/ProfileView.vue'
import EditProfileView from '@/views/user/EditProfileView.vue'

export default [
    {
        path: '/profile',
        name: 'profile',
        component: ProfileView,
        meta: { requiresAuth: true }
    },
    {
        path: '/profile/edit',
        name: 'edit-profile',
        component: EditProfileView,
        meta: { requiresAuth: true }
    }
]

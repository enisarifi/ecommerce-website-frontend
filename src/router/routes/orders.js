import SellerOrdersView from '@/views/orders/SellerOrdersView.vue'
import MyOrdersView from "@/views/orders/MyOrdersView.vue";

export default [
    {
        path: '/orders',
        name: 'my-orders',
        component: MyOrdersView,
        meta: { requiresAuth: true }
    },
    {
        path: '/orders/seller',
        name: 'seller-orders',
        component: SellerOrdersView,
        meta: { requiresAuth: true }
    }
]

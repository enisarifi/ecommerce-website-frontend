import ProductsView from '@/views/product/ProductsView.vue'
import ProductDetailsView from '@/views/product/ProductDetailsView.vue'
import AddProductView from '@/views/product/AddProductView.vue'
import EditProductView from "@/views/product/EditProductView.vue";

export default [
    {
        path: '/products/my',
        name: 'products',
        component: ProductsView,
        meta: { requiresAuth: true }
    },
    {
        path: '/products/:id',
        name: 'product-details',
        component: ProductDetailsView,
        meta: { requiresAuth: true }
    },
    {
        path: '/products/my',
        name: 'products',
        component: ProductsView,
        meta: { requiresAuth: true }
    },
    {
        path: '/products/add',
        name: 'add-product',
        component: AddProductView,
        meta: { requiresAuth: true }
    },
    {
        path: '/products/:id/edit',
        name: 'edit-product',
        component: EditProductView,
        meta: { requiresAuth: true }
    }
]

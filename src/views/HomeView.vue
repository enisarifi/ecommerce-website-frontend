<template>
  <div class="container py-4">
    <div class="row">

      <div class="col-md-3">
        <CategorySidebar @update:filters="onFiltersChanged" />
      </div>

      <div class="col-md-9">
        <h2 class="fw-bold mb-4">Shop All Products</h2>

        <div v-if="loading" class="text-muted text-center">Loading products...</div>
        <div v-else-if="filteredProducts.length === 0" class="text-muted text-center">
          No products match your filters.
        </div>
        <div v-else>
          <ProductCard
              v-for="product in filteredProducts"
              :key="product.id"
              :product="product"
              @refresh="fetchProducts"
          />
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue'
import client from '@/heplers/client'
import ProductCard from '@/components/product/ProductCard.vue'
import CategorySidebar from '@/components/product/CategorySidebar.vue'
import { useAppToast } from '@/composables/useAppToast'

const { showError } = useAppToast()

const products = ref([])
const filters = ref({
  categories: [],
  minPrice: null,
  maxPrice: null,
  inStockOnly: false,
})
const loading = ref(true)

const props = defineProps({
  searchTerm: {
    type: String,
    default: ''
  }
})


const fetchProducts = async () => {
  try {
    const res = await client.get('products/available')
    products.value = res.data
  } catch (e) {
    showError('Failed to fetch products.')
  } finally {
    loading.value = false
  }
}

const onFiltersChanged = (newFilters) => {
  filters.value = newFilters
}



// const filteredProducts = computed(() => {
//   return products.value.filter((p) => {
//     // Category filter
//     const matchesCategory =
//         !filters.value.categories.length ||
//         filters.value.categories.includes(p.categoryId)
//
//     // Price filter
//     const price = parseFloat(p.price)
//     const matchesMin = filters.value.minPrice == null || price >= filters.value.minPrice
//     const matchesMax = filters.value.maxPrice == null || price <= filters.value.maxPrice
//
//     // Stock filter
//     const matchesStock = !filters.value.inStockOnly || p.stock > 0
//
//     return matchesCategory && matchesMin && matchesMax && matchesStock
//   })
// })
const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchesCategory =
        !filters.value.categories.length ||
        filters.value.categories.includes(p.categoryId)

    const price = parseFloat(p.price)
    const matchesMin = filters.value.minPrice == null || price >= filters.value.minPrice
    const matchesMax = filters.value.maxPrice == null || price <= filters.value.maxPrice

    const matchesStock = !filters.value.inStockOnly || p.stock > 0

    const search = props.searchTerm.trim().toLowerCase()
    const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)

    return matchesCategory && matchesMin && matchesMax && matchesStock && matchesSearch
  })
})


onMounted(fetchProducts)

const searchTerm = ref('')

const onSearch = (term) => {
  searchTerm.value = term.toLowerCase()
}

</script>







<!--<script setup>-->
<!--import { onMounted, ref } from 'vue'-->
<!--import client from "@/heplers/client.js"-->
<!--import { useAuthStore } from "@/stores/auth.js"-->
<!--import { useAppToast } from "@/composables/useAppToast.js"-->
<!--import { useCartStore } from '@/stores/cart.js'-->

<!--const { showSuccess, showError } = useAppToast()-->
<!--const products = ref([])-->
<!--const loading = ref(true)-->

<!--const authStore = useAuthStore()-->
<!--const cart = useCartStore()-->

<!--const fetchProducts = async () => {-->
<!--  try {-->
<!--    const response = await client.get('products/available')-->
<!--    products.value = response.data-->
<!--  } catch (e) {-->
<!--    showError('Failed to fetch products.')-->
<!--    console.error('Error fetching products:', e)-->
<!--  } finally {-->
<!--    loading.value = false-->
<!--  }-->
<!--}-->

<!--const addToCart = async (productId) => {-->
<!--  try {-->
<!--    await cart.addItem(productId, 1) // -->
<!--    showSuccess('Product added to cart!')-->
<!--  } catch (error) {-->
<!--    const msg = error.response?.data?.message || "Something went wrong!"-->
<!--    showError(msg)-->
<!--    console.error("Error adding to cart:", error)-->
<!--  }-->
<!--}-->

<!--onMounted(() => {-->
<!--  fetchProducts()-->
<!--  cart.loadCart()-->
<!--})-->
<!--</script>-->


<!--<template>-->
<!--  <div class="container py-4">-->
<!--    <h1 class="h4 fw-bold mb-4">Shop All Products</h1>-->

<!--    <div v-if="loading" class="text-muted text-center">Loading...</div>-->
<!--    <div v-else-if="products.length === 0" class="text-muted text-center">There are no products available.</div>-->

<!--    <div v-else class="d-flex flex-column gap-4">-->
<!--      <div-->
<!--          v-for="product in products"-->
<!--          :key="product.id"-->
<!--          class="card flex-row shadow-sm border-0 p-3"-->
<!--          style="min-height: 220px;"-->
<!--      >-->
<!--        <img-->
<!--            :src="product.imageUrl"-->
<!--            :alt="product.name"-->
<!--            class="img-fluid"-->
<!--            style="width: 180px; height: 180px; object-fit: cover; border-radius: 8px;"-->
<!--        />-->

<!--        <div class="card-body d-flex flex-column justify-content-between">-->
<!--          <div>-->
<!--            <h5 class="card-title mb-1">{{ product.name }}</h5>-->
<!--            <p class="text-muted small mb-2">{{ product.description }}</p>-->
<!--            <p class="fw-bold text-success h5">${{ product.price }}</p>-->
<!--          </div>-->

<!--          <div>-->
<!--            <button-->
<!--                v-if="authStore.isLoggedIn && product.sellerId !== authStore.loggedInUser?.id"-->
<!--                @click="addToCart(product.id)"-->
<!--                class="btn btn-primary btn-sm"-->
<!--            >-->
<!--              Add to Cart-->
<!--            </button>-->

<!--            <span-->
<!--                v-else-if="authStore.isLoggedIn && product.sellerId === authStore.loggedInUser?.id"-->
<!--                class="badge bg-secondary"-->
<!--            >-->
<!--              Your Product-->
<!--            </span>-->

<!--            <span-->
<!--                v-else-->
<!--                class="badge bg-warning text-dark"-->
<!--            >-->
<!--              Login to add to cart-->
<!--            </span>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->





<template>
  <div class="container py-5">
    <h1 class="h4 fw-bold mb-4">Your Products</h1>

    <div v-if="products.length === 0" class="text-muted text-center">
      You haven’t listed any products yet.
    </div>

    <div v-else class="row g-4">
      <div
          class="col-12 col-sm-6 col-md-4 col-lg-3"
          v-for="product in products"
          :key="product.id"
      >
        <div class="card h-100 shadow-sm border-0">
          <!-- Image -->
          <div class="position-relative">
<!--            <img-->
<!--                :src="resolveImage(product)"-->
<!--                :alt="product.name"-->
<!--                class="card-img-top"-->
<!--                style="height: 180px; object-fit: cover;"-->
<!--                @error="handleImageError"-->
<!--            />-->

            <img
                :src="resolveImage(product)"
                :alt="product.name"
                class="card-img-top"
                style="height: 180px; object-fit: cover;"
                @error="handleImageError"
            />


          </div>

          <!-- Card body -->
          <div class="card-body d-flex flex-column justify-content-between">
            <div>
              <h5 class="card-title mb-1">{{ product.name }}</h5>
              <p class="text-muted small mb-2">{{ product.description }}</p>
              <p class="fw-bold text-success mb-3">${{ product.price }}</p>
            </div>

            <!-- Action buttons -->
            <div class="d-flex gap-2">
              <router-link
                  :to="{ name: 'edit-product', params: { id: product.id } }"
                  class="btn btn-sm btn-outline-primary w-100"
              >
                Edit
              </router-link>
              <button
                  @click="deleteProduct(product.id)"
                  class="btn btn-sm btn-outline-danger w-100"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import client from '@/heplers/client'
import { useAppToast } from '@/composables/useAppToast'

const { showSuccess, showError } = useAppToast()
const products = ref([])

const resolveImage = (product) => {
  console.log('Resolving image for:', product.name)
  console.log('imageUrl:', product.imageUrl)
  console.log('imagePath:', product.imagePath)

  if (product.imageUrl && product.imageUrl.startsWith('http')) {
    console.log('Using imageUrl:', product.imageUrl)
    return product.imageUrl
  }

  if (product.imagePath) {
    const fullPath = `http://localhost:8080/uploads/${encodeURIComponent(product.imagePath)}`
    console.log('Using imagePath:', fullPath)
    return fullPath
  }

  console.log('Falling back to placeholder')
  return 'http://localhost:8080/uploads//placeholder.png'
}


const handleImageError = (e) => {
  const fallback = 'http://localhost:8080/uploads//placeholder.png'
  if (!e.target.src.includes(fallback)) {
    console.log("Error : " + e)
    console.warn('Image load failed, falling back to placeholder')
    e.target.src = fallback
  }
}


const fetchProducts = async () => {
  try {
    const response = await client.get('products/my')
    products.value = response.data
  } catch (e) {
    showError('Failed to load your products.')
    console.error(e)
  }
}

const deleteProduct = async (productId) => {
  if (!confirm('Are you sure you want to delete this product?')) return

  try {
    await client.delete(`products/${productId}`)
    products.value = products.value.filter(p => p.id !== productId)
    showSuccess('Product deleted.')
  } catch (e) {
    showError('Could not delete product.')
    console.error(e)
  }
}

onMounted(fetchProducts)
</script>



<!--<template>-->
<!--  <div class="p-6">-->
<!--    <h1 class="text-2xl font-semibold mb-6">Your Products</h1>-->
<!--    <div v-if="products.length === 0" class="text-gray-500">No products available.</div>-->

<!--    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">-->
<!--      <div-->
<!--          v-for="product in products"-->
<!--          :key="product.id"-->
<!--          class="bg-white rounded-2xl shadow-sm p-4 flex flex-col justify-between transition hover:shadow-lg mb-4"-->
<!--      >-->
<!--        <img-->
<!--            :src="product.imageUrl || 'https://via.placeholder.com/300x200'"-->
<!--            alt="product image"-->
<!--            class="h-48 w-full object-cover rounded-xl mb-4"-->
<!--        />-->
<!--        <h2 class="text-lg font-medium">{{ product.name }}</h2>-->
<!--        <p class="text-sm text-gray-600 mb-2 line-clamp-2">{{ product.description }}</p>-->
<!--        <p class="text-blue-600 font-bold text-md">${{ product.price }}</p>-->

<!--        <div class="mt-4 flex justify-between items-center">-->
<!--          <button class="text-sm text-black bg-blue-500 hover:bg-blue-600 px-4 py-1.5 rounded-3">View</button>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup>-->
<!--import { ref, onMounted } from 'vue'-->
<!--import client from "@/heplers/client.js";-->

<!--const products = ref([])-->

<!--onMounted(async () => {-->
<!--  try {-->
<!--    const response = await client.get('products/my')-->
<!--    products.value = response.data-->
<!--  } catch (e) {-->
<!--    console.error('Error fetching products:', e)-->
<!--  }-->
<!--})-->
<!--</script>-->

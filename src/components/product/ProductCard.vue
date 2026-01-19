<template>
  <div class="card shadow-sm position-relative h-100">
    <!-- Optional ribbon -->
    <div v-if="product.stock > 20" class="ribbon bg-danger text-white">
      🔥 Best Seller
    </div>

    <div class="position-relative">
      <img
          v-if="displayImage"
          :src="displayImage"
          class="img-fluid rounded"
          style="height: 180px; object-fit: cover;"
          @error="handleImageError"
      />
      <div
          v-else
          class="bg-secondary d-flex align-items-center justify-content-center"
          style="height: 180px;"
      >
        <span class="text-white">No Image</span>
      </div>



      <span
          v-if="product.discount && product.discount > 0"
          class="position-absolute top-0 start-0 badge bg-danger"
          style="transform: rotate(-15deg); margin: 10px;"
      >
        SALE
      </span>
    </div>

    <div class="card-body d-flex flex-column justify-content-between">
      <div>
        <h5 class="card-title mb-1">{{ product.name }}</h5>
        <p class="text-muted small">{{ product.description }}</p>
      </div>

      <div class="mb-2">
        <template v-if="product.discount && product.discount > 0">
          <span class="text-danger fw-bold me-2">
            ${{ product.finalPrice }}
          </span>
          <span class="text-muted text-decoration-line-through">
            ${{ product.price }}
          </span>
          <span class="badge bg-success ms-2">-{{ product.discount }}%</span>
        </template>
        <template v-else>
          <span class="fw-bold text-success">${{ product.price }}</span>
        </template>
      </div>

      <p class="mt-3 fw-bold h5 text-success">${{ product.price }}</p>

      <router-link
          v-if="auth.isLoggedIn && product.sellerId === auth.loggedInUser?.id"
          :to="{ name: 'edit-product', params: { id: product.id } }"
          class="btn btn-sm btn-outline-secondary mt-2"
      >
        Edit Product
      </router-link>

      <button
          v-if="auth.isLoggedIn && product.sellerId === auth.loggedInUser?.id"
          @click="deleteProduct(product.id)"
          class="btn btn-sm btn-danger mt-2"
      >
        Delete
      </button>

      <button
          v-if="auth.isLoggedIn && product.sellerId !== auth.loggedInUser?.id && product.stock > 0"
          @click="addToCart(product.id)"
          class="btn btn-primary btn-sm mt-2"
      >
        Add to Cart
      </button>


      <span v-else-if="auth.isLoggedIn && product.sellerId === auth.loggedInUser?.id" class="badge bg-warning text-dark mt-2">
        Your Product
      </span>

      <span v-else class="badge bg-secondary text-light mt-2">
        Log in to add to cart
      </span>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useAppToast } from '@/composables/useAppToast'
import AuthImage from '@/components/AuthImage.vue';
import {onMounted, ref} from "vue";
import client from "@/heplers/client.js";



const auth = useAuthStore()
const cart = useCartStore()
const { showSuccess, showError } = useAppToast()

const props = defineProps({ product: Object })
const displayImage = ref('')
let objectUrl = null


const loadImage = () => {
  if (props.product.imageUrl && props.product.imageUrl.startsWith('http')) {
    displayImage.value = props.product.imageUrl
    return
  }

  if (props.product.imagePath) {
    displayImage.value = `http://localhost:8080/uploads/${encodeURIComponent(props.product.imagePath)}`
    return
  }

  displayImage.value = '/placeholder.png'
}

// const loadImage = async () => {
//   try {
//     // 1. Try imageUrl first
//     if (props.product.imageUrl) {
//       displayImage.value = props.product.imageUrl
//       return
//     }
//
//     // 2. Try authenticated imagePath
//     if (props.product.imagePath) {
//       const token = localStorage.getItem('authToken')
//       const response = await client.get(`/images?path=${encodeURIComponent(props.product.imagePath)}`, {
//         responseType: 'blob',
//         headers: { Authorization: `Bearer ${token}` }
//       })
//
//       objectUrl = URL.createObjectURL(response.data)
//       displayImage.value = objectUrl
//       return
//     }
//
//     // 3. Fallback to placeholder
//     displayImage.value = '/placeholder.png'
//   } catch (e) {
//     console.error('Image load failed:', e)
//     displayImage.value = '/placeholder.png'
//   }
// }

const emit = defineEmits(['refresh'])

const deleteProduct = async (productId) => {
  if (!confirm('Are you sure you want to delete this product?')) return;

  try {
    await client.delete(`products/${productId}`)
    showSuccess('Product deleted!')
    emit('refresh') // tell parent to refetch
  } catch (e) {
    showError(e.response?.data?.message || 'Failed to delete product')
  }
}


const addToCart = async (productId) => {
  try {
    await cart.addItem(productId)
    showSuccess('Added to cart')
  } catch (e) {
    const msg = e.response?.data?.message || "Couldn't add to cart"
    showError(msg)
  }
}

const handleImageError = () => {
  displayImage.value = '/placeholder.png'
}


onMounted(() => {
  loadImage()
})


</script>

<style scoped>
.ribbon {
  position: absolute;
  top: 10px;
  left: -10px;
  transform: rotate(-45deg);
  padding: 5px 40px;
  font-size: 0.75rem;
}

.card-img-top {
  height: 180px;
  object-fit: cover;
}
</style>
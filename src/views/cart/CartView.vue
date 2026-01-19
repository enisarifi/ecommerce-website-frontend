<template>
  <div class="p-6 max-w-4xl mx-auto">
    <h1 class="text-2xl font-bold text-dark mb-6">🛒 Your Cart</h1>

    <div v-if="loading" class="text-center text-muted">Loading...</div>

    <div v-else-if="cart.items.length === 0" class="text-center text-muted">
      Your cart is empty.
    </div>

    <div v-else class="space-y-4">
      <div
          v-for="item in cart.items"
          :key="item.itemId"
          class="bg-white rounded shadow d-flex align-items-center p-3 gap-3"
      >
        <!-- Image -->
        <img
            :src="resolveImage(item)"
            alt="Product Image"
            class="rounded border"
            style="width: 96px; height: 96px; object-fit: cover;"
            @error="(e) => handleImageError(e)"
        />

        <!-- Info -->
        <div class="flex-grow-1">
          <h5 class="mb-1 text-dark">{{ item.productName }}</h5>
          <p class="mb-0 text-secondary small">
            {{ item.quantity }} × ${{ item.priceAtAdd }}
          </p>
          <p class="mb-0 fw-semibold text-success">
            Total: ${{ item.totalPrice }}
          </p>
        </div>

        <!-- Remove -->
        <button
            @click="removeItem(item.itemId)"
            class="btn btn-outline-danger btn-sm"
        >
          <i class="bi bi-trash"></i> Remove
        </button>
      </div>

      <!-- Total & Checkout -->
      <div class="text-end mt-4">
        <p class="h5 fw-bold text-dark">Cart Total: ${{ cartTotal }}</p>
        <button
            @click="checkout"
            class="btn btn-success px-4 mt-2"
        >
          Checkout
        </button>
      </div>
    </div>
  </div>
</template>




<script setup>
import { onMounted, computed, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useAppToast } from '@/composables/useAppToast'

const cart = useCartStore()
const loading = ref(true)
const { showSuccess, showError } = useAppToast()

const cartTotal = computed(() =>
    cart.items.reduce((total, item) => {
      const price = parseFloat(item.priceAtAdd)
      return total + (isNaN(price) ? 0 : price * item.quantity)
    }, 0).toFixed(2)
)

const resolveImage = (item) => {
  if (item.imageUrl && item.imageUrl.startsWith('http')) {
    return item.imageUrl
  }

  if (item.imagePath) {
    return `http://localhost:8080/uploads/${encodeURIComponent(item.imagePath)}`
  }

  return '/placeholder.jpg'
}

const handleImageError = (e) => {
  e.target.src = '/placeholder.jpg'
}

const removeItem = async (itemId) => {
  try {
    await cart.removeItem(itemId)
    showSuccess("Item removed from cart.")
  } catch (e) {
    showError(e.response?.data?.message || "Could not remove item")
  }
}

const checkout = async () => {
  try {
    await cart.checkout()
    showSuccess("Checkout successful!")
  } catch (error) {
    console.log("Da error " + error)
    const msg = error.response?.data?.message || "Checkout failed"
    showError(msg)
  }
}

onMounted(async () => {
  await cart.loadCart()
  loading.value = false
})
</script>

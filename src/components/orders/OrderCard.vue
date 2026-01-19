<template>
  <div class="card mb-4 shadow-sm p-3">
    <h5 class="fw-bold mb-3">Order #{{ order.id }}</h5>
    <p class="text-muted mb-4">
      Buyer: {{ order.buyerName }} (ID: {{ order.buyerId }})
    </p>

    <div class="row g-3">
      <div
          class="col-md-6 col-lg-4"
          v-for="item in order.items"
          :key="item.productId"
      >
        <div class="card h-100 border-0">
          <img
              :src="resolveImage(item)"
              alt="Product Image"
              class="card-img-top rounded"
              style="height: 200px; object-fit: cover"
              @error="onImageError($event)"
          />
          <div class="card-body px-2 py-3">
            <h6 class="card-title mb-1">{{ item.productName }}</h6>
            <p class="card-text text-muted mb-1">
              Quantity: {{ item.quantity }} × ${{ item.priceAtPurchase }}
            </p>
            <p class="fw-semibold">
              Total: ${{ (item.quantity * item.priceAtPurchase).toFixed(2) }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="text-end mt-4 fw-bold fs-5">
      Order Total: ${{ order.totalPrice.toFixed(2) }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  order: Object
})

const resolveImage = (item) => {
  if (item.imageUrl?.startsWith('http')) {
    return item.imageUrl
  }

  if (item.imagePath) {
    return `http://localhost:8080/uploads/${encodeURIComponent(item.imagePath)}`
  }

  return '/placeholder.png'
}

const onImageError = (e) => {
  const fallback = '/placeholder.png'
  if (!e.target.src.includes(fallback)) {
    console.warn('Image failed to load, falling back')
    e.target.src = fallback
  }
}
</script>

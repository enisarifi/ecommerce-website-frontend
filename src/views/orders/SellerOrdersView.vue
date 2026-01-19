<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Orders for My Products</h1>
    <div v-if="loading" class="text-gray-500">Loading...</div>
    <div v-else-if="orders.length === 0" class="text-gray-500">No orders include your products.</div>
    <div v-else>
      <OrderCard v-for="order in orders" :key="order.id" :order="order" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import client from '@/heplers/client'
import OrderCard from '@/components/orders/OrderCard.vue'

const orders = ref([])
const loading = ref(true)

const fetchOrders = async () => {
  try {
    const response = await client.get('orders/seller')
    orders.value = response.data
  } catch (e) {
    console.error('Error fetching seller orders:', e)
  } finally {
    loading.value = false
  }
}

onMounted(fetchOrders)
</script>

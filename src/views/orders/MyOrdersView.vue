<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">My Orders</h1>
    <div v-if="loading" class="text-gray-500">Loading...</div>
    <div v-else-if="orders.length === 0" class="text-gray-500">No orders found.</div>
    <div v-else>
      <OrderCard
          v-for="order in orders"
          :key="order.id"
          :order="order"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import client from '@/heplers/client.js'
import OrderCard from '@/components/orders/OrderCard.vue'

const orders = ref([])
const loading = ref(true)

const fetchOrders = async () => {
  try {
    const res = await client.get('orders')
    orders.value = res.data
  } catch (e) {
    console.error('Error fetching orders:', e)
  } finally {
    loading.value = false
  }
}

onMounted(fetchOrders)
</script>

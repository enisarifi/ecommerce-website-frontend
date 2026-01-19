// stores/cart.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import client from '@/heplers/client'

export const useCartStore = defineStore('cart', () => {
    const items = ref([])

    const itemCount = computed(() =>
        items.value.reduce((total, item) => total + item.quantity, 0)
    )

    const loadCart = async () => {
        try {
            const res = await client.get('cart')
            items.value = res.data.items
        } catch (e) {
            console.error('Failed to load cart', e)
            items.value = []
        }
    }

    const removeItem = async (itemId) => {
        try {
            await client.delete(`cart/item/${itemId}`)
            await loadCart()
        } catch (e) {
            console.log("Error : " + e)
            console.log("Error : " + e.response)
            console.log("Error meesage" + e.message)
            console.error('Failed to remove item', e)
        }
    }

    const addItem = async (productId, quantity = 1) => {
        try {
            await client.post('cart/add', { productId, quantity })
            await loadCart()
        } catch (e) {
            console.error('Failed to add to cart', e)
            throw e
        }
    }

    const checkout = async () => {
        try {
            await client.post('cart/checkout')
            await loadCart()
        } catch (e) {
            console.error('Checkout failed', e)
            throw e
        }
    }

    return { items, itemCount, loadCart, addItem, removeItem, checkout }
})

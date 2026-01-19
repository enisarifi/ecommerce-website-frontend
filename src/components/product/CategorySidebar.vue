<template>
  <div class="bg-white p-3 rounded shadow-sm">
    <h5 class="fw-bold mb-3">Filter by Category</h5>

    <div v-for="cat in categories" :key="cat.id" class="form-check mb-2">
      <input
          class="form-check-input"
          type="checkbox"
          :id="'category-' + cat.id"
          :value="cat.id"
          v-model="selectedCategories"
          @change="emitFilters"
      />
      <label class="form-check-label" :for="'category-' + cat.id">
        {{ cat.name }}
      </label>
    </div>

    <hr class="my-3" />

    <div class="mb-3">
      <label class="form-label">Price Range</label>
      <div class="d-flex gap-2">
        <input
            type="number"
            class="form-control"
            v-model.number="minPrice"
            placeholder="Min"
            @input="emitFilters"
        />
        <input
            type="number"
            class="form-control"
            v-model.number="maxPrice"
            placeholder="Max"
            @input="emitFilters"
        />
      </div>
    </div>

    <div class="form-check mb-3">
      <input
          class="form-check-input"
          type="checkbox"
          id="inStockOnly"
          v-model="inStockOnly"
          @change="emitFilters"
      />
      <label class="form-check-label" for="inStockOnly">
        In Stock Only
      </label>
    </div>

    <!-- Reset Button -->
    <button class="btn btn-sm btn-outline-secondary w-100" @click="resetFilters">
      Reset Filters
    </button>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import client from '@/heplers/client.js'

const emit = defineEmits(['update:filters'])

const categories = ref([])
const selectedCategories = ref([])
const minPrice = ref(null)
const maxPrice = ref(null)
const inStockOnly = ref(false)

const emitFilters = () => {
  emit('update:filters', {
    categories: selectedCategories.value,
    minPrice: minPrice.value,
    maxPrice: maxPrice.value,
    inStockOnly: inStockOnly.value,
  })
}

const resetFilters = () => {
  selectedCategories.value = []
  minPrice.value = null
  maxPrice.value = null
  inStockOnly.value = false
  emitFilters()
}

const fetchCategories = async () => {
  try {
    const res = await client.get('categories')
    categories.value = res.data
  } catch (e) {
    console.error('Failed to fetch categories', e)
  }
}

onMounted(fetchCategories)
</script>

<template>
  <div class="container py-5">
    <h2 class="mb-4">Manage Categories</h2>

    <form @submit.prevent="createCategory" class="d-flex gap-2 mb-4">
      <input v-model="newCategory" class="form-control" placeholder="New category name" required />
      <button class="btn btn-primary">Add</button>
    </form>

    <ul class="list-group">
      <li
          v-for="cat in categories"
          :key="cat.id"
          class="list-group-item d-flex justify-content-between align-items-center"
      >
        {{ cat.name }}
        <button @click="deleteCategory(cat.id)" class="btn btn-sm btn-danger">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import client from '@/heplers/client'
import { useAppToast } from '@/composables/useAppToast'

const categories = ref([])
const newCategory = ref('')
const { showSuccess, showError } = useAppToast()

const fetchCategories = async () => {
  try {
    const res = await client.get('categories')
    categories.value = res.data
  } catch (e) {
    showError('Failed to load categories')
  }
}

const createCategory = async () => {
  try {
    const res = await client.post('categories', { name: newCategory.value })
    categories.value.push(res.data)
    newCategory.value = ''
    showSuccess('Category created!')
  } catch (e) {
    showError(e.response?.data?.message || 'Could not create category')
  }
}

const deleteCategory = async (id) => {
  if (!confirm('Are you sure?')) return

  try {
    await client.delete(`categories/${id}`)
    categories.value = categories.value.filter(c => c.id !== id)
    showSuccess('Category deleted')
  } catch (e) {
    showError('Failed to delete category')
  }
}

onMounted(fetchCategories)
</script>

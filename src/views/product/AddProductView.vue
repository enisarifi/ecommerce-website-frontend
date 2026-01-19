<template>
  <div class="container py-5">
    <h2 class="mb-4">Post a New Product</h2>

    <form @submit.prevent="submitProduct" class="card p-4 shadow-sm">
      <div class="mb-3">
        <label class="form-label">Product Name</label>
        <input v-model="form.name" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Description</label>
        <textarea v-model="form.description" class="form-control" required></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Price</label>
        <input type="number" v-model.number="form.price" class="form-control" required min="0" step="0.01" />
      </div>

      <div class="mb-3">
        <label class="form-label">Stock</label>
        <input type="number" v-model.number="form.stock" class="form-control" required min="1" />
      </div>

      <div class="mb-3">
        <label class="form-label">Product Image</label>
        <input
            type="file"
            accept="image/*"
            @change="handleImageUpload"
            class="form-control"
            ref="fileInput"
        >
        <div v-if="imagePreview" class="mt-2">
          <img :src="imagePreview" alt="Preview" class="img-thumbnail" style="max-height: 200px;">
        </div>
        <div class="mt-2">
          <small class="text-muted">Or enter image URL:</small>
          <input v-model="form.imageUrl" class="form-control mt-1" placeholder="https://example.com/image.jpg">
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label">Category</label>
        <select v-model="form.categoryId" class="form-select" required>
          <option :value="null" disabled>Select a category</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
      </div>

      <button
          type="submit"
          class="btn btn-primary"
          :disabled="isSubmitting"
      >
        {{ isSubmitting ? 'Submitting...' : 'Submit Product' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import client from '@/heplers/client'
import { useAppToast } from '@/composables/useAppToast'

const { showSuccess, showError } = useAppToast()

const form = ref({
  name: '',
  description: '',
  price: null,
  stock: 1,
  imageUrl: '',
  categoryId: null
})

const categories = ref([])
const imageFile = ref(null)
const imagePreview = ref(null)
const isSubmitting = ref(false)
const fileInput = ref(null)

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file && file.type.startsWith('image/')) {
    imageFile.value = file
    form.value.imageUrl = ''

    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  } else {
    imageFile.value = null
    imagePreview.value = null
    if (fileInput.value) {
      fileInput.value.value = ''
    }
    showError('Please select a valid image file (JPEG, PNG, etc.)')
  }
}

// Fetch categories
// const fetchCategories = async () => {
//   try {
//     const res = await client.get('/api/v1/categories')
//     categories.value = res.data
//   } catch (e) {
//     console.log("Error fetching categories", e)
//     showError('Failed to load categories')
//   }
// }

const fetchCategories = async () => {
  try {
    console.log("Fetching categories...")
    const res = await client.get('/categories', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    })
    console.log("Categories fetched:", res.data)
    categories.value = res.data
  } catch (e) {
    console.error("Full error:", e)
    showError(`Failed to load categories: ${e.response?.data?.message || 'Server error'}`)
  }
}

const submitProduct = async () => {
  if (isSubmitting.value) return

  isSubmitting.value = true

  try {
    const formData = new FormData()

    formData.append('name', form.value.name)
    formData.append('description', form.value.description)
    formData.append('price', form.value.price)
    formData.append('stock', form.value.stock)
    formData.append('categoryId', form.value.categoryId)

    if (imageFile.value) {
      formData.append('image', imageFile.value)
    } else if (form.value.imageUrl) {
      formData.append('imageUrl', form.value.imageUrl)
    }

    const token = localStorage.getItem('authToken')

    const response = await client.post('/products', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    })

    showSuccess('Product added successfully!')

    form.value = {
      name: '',
      description: '',
      price: null,
      stock: 1,
      imageUrl: '',
      categoryId: null
    }

    imageFile.value = null
    imagePreview.value = null
    if (fileInput.value) {
      fileInput.value.value = ''
    }

  } catch (e) {
    let errorMessage = 'Product submission failed'

    if (e.response) {
      errorMessage = e.response.data?.message ||
          e.response.data?.error ||
          `Server error: ${e.response.status}`
    } else if (e.message) {
      errorMessage = e.message
    }

    showError(errorMessage)
    console.error('Submission error:', e)
  } finally {
    isSubmitting.value = false
  }
}

onMounted(fetchCategories)
</script>
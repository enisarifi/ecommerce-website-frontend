<template>
  <div class="container py-5">
    <h2 class="mb-4">Edit Product</h2>

    <form @submit.prevent="submitForm" enctype="multipart/form-data">
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input v-model="form.name" type="text" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Description</label>
        <textarea v-model="form.description" class="form-control" required></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Price</label>
        <input v-model.number="form.price" type="number" step="0.01" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Stock</label>
        <input v-model.number="form.stock" type="number" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Category</label>
        <select v-model="form.categoryId" class="form-select" required>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
      </div>



      <div class="mb-3">
        <label class="form-label">Image</label>
        <input type="file" @change="onFileChange" class="form-control" />
      </div>

      <div class="mb-3">
        <label class="form-label">Image Preview</label>
        <div v-if="previewImage">
          <img :src="previewImage" class="img-thumbnail" style="max-height: 200px;" />
        </div>
        <div v-else class="text-muted">No image available.</div>
      </div>


      <button type="submit" class="btn btn-success">Update Product</button>
    </form>
  </div>
</template>

<script setup>
import {computed, onMounted, ref} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import client from '@/heplers/client'
import { useAppToast } from '@/composables/useAppToast'

const { showSuccess, showError } = useAppToast()
const route = useRoute()
const router = useRouter()

const form = ref({
  name: '',
  description: '',
  price: null,
  stock: null,
  categoryId: null,
  imageUrl: '',
  imagePath: '',
  imageFile: null
})

const categories = ref([])

const fetchProduct = async () => {
  try {
    const res = await client.get(`products/${route.params.id}`)
    const data = res.data
    Object.assign(form.value, data)
    console.log('Fetched product:', res.data)
  } catch (e) {
    showError('Failed to load product')
  }
}

const fetchCategories = async () => {
  try {
    const res = await client.get('categories')
    categories.value = res.data
  } catch {
    showError('Failed to load categories')
  }
}

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    form.value.imageFile = file
    form.value.imageUrl = ''
  }
}

const previewImage = computed(() => {

  if (form.value.imageFile) {
    return URL.createObjectURL(form.value.imageFile)
  }

  if (form.value.imagePath) {
    return `http://localhost:8080/uploads/${form.value.imagePath}`
  }

  if (form.value.imageUrl) {
    return form.value.imageUrl
  }

  return null
})



const submitForm = async () => {
  try {
    const payload = new FormData()
    payload.append('name', form.value.name)
    payload.append('description', form.value.description)
    payload.append('price', form.value.price)
    payload.append('stock', form.value.stock)
    payload.append('categoryId', form.value.categoryId)
    if (form.value.imageFile) {
      payload.append('image', form.value.imageFile)
    }

    await client.put(`products/${route.params.id}`, payload, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })

    showSuccess('Product updated!')
    router.push({ name: 'products' })
  } catch (e) {
    console.error(e)
    showError('Failed to update product')
  }
}

onMounted(() => {
  fetchProduct()
  fetchCategories()
})
</script>

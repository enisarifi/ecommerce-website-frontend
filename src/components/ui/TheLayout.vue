<script setup>
import TheNavbar from '@/components/ui/TheNavbar.vue'
import TheFooter from '@/components/ui/TheFooter.vue'
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from "vue-router";
const auth = useAuthStore()
import { ref } from 'vue'

const router = useRouter()
// router.afterEach((to) => {
//   if (to.meta.requiresAuth && !auth.isLoggedIn) {
//     router.replace({ name: 'login' })
//   }
// })


const searchTerm = ref('')

const updateSearch = (term) => {
  searchTerm.value = term
}

</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <TheNavbar @search="updateSearch" />
    <main class="flex-grow-1 container py-4" id="main">
      <router-view v-slot="{ Component }">
        <component :is="Component" :search-term="searchTerm" />
      </router-view>
    </main>
    <TheFooter />
  </div>
</template>

<style>

</style>
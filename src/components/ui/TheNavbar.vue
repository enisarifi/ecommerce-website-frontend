<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm py-3">
    <div class="container-fluid">
      <!-- Brand -->
      <router-link class="navbar-brand fw-bold fs-4 text-primary" :to="{ name: 'home' }">
        🛒 Shop
      </router-link>

      <!-- Search Bar -->
<!--      <form class="d-flex mx-auto w-50">-->
<!--        <input-->
<!--            class="form-control me-2"-->
<!--            type="search"-->
<!--            placeholder="Search for products"-->
<!--            aria-label="Search"-->
<!--        />-->
<!--        <button class="btn btn-outline-primary" type="submit">-->
<!--          <i class="bi bi-search"></i>-->
<!--        </button>-->
<!--      </form>-->

      <div class="d-flex mx-auto w-50">
        <input
            v-model="searchTerm"
            class="form-control me-2"
            type="search"
            placeholder="Search for products"
            aria-label="Search"
        />
        <button class="btn btn-outline-primary" type="button">
          <i class="bi bi-search"></i>
        </button>
      </div>

      <div class="d-flex align-items-center">
        <router-link :to="{ name: 'cart' }" class="btn position-relative me-3">
          <i class="bi bi-cart3 fs-5"></i>
          <span
              class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style="font-size: 0.7rem;"
          >
            {{ cart.itemCount }}
          </span>
        </router-link>

        <template v-if="auth.isLoggedIn">
          <div class="dropdown">
            <button
                class="btn btn-outline-secondary dropdown-toggle"
                type="button"
                id="userDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
            >
              {{ auth.loggedInUser?.name || 'Account' }}
            </button>
            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
              <li>
                <router-link class="dropdown-item" :to="{ name: 'my-orders' }">My Orders</router-link>
              </li>
              <li>
                <router-link class="dropdown-item" :to="{ name: 'products' }">My Products</router-link>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <router-link class="dropdown-item" :to="{ name: 'add-product' }">Add Product</router-link>
              </li>
              <router-link
                  v-if="auth.loggedInUser?.role === 'ADMIN'"
                  :to="{ name: 'admin-categories' }"
                  class="dropdown-item"
              >
                Manage Categories
              </router-link>

              <li>
                <button class="dropdown-item text-danger" @click="auth.logOut">Logout</button>
              </li>
            </ul>
          </div>
        </template>

        <template v-else>
          <router-link :to="{ name: 'login' }" class="btn btn-outline-primary me-2">Login</router-link>
          <router-link :to="{ name: 'register' }" class="btn btn-primary">Register</router-link>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import {ref, watch} from "vue";

const auth = useAuthStore()
const cart = useCartStore()

const searchTerm = ref('')

const emit = defineEmits(['search'])
watch(searchTerm, (newVal) => emit('search', newVal))

</script>

<template>
  <div class="login-wrapper">
    <div class="login-card">
      <form @submit.prevent="submitLogin" class="form">
        <h2 class="title">Welcome Back</h2>

        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" placeholder="you@example.com" />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <div class="password-wrapper">
            <input
                :type="showPassword ? 'text' : 'password'"
                id="password"
                v-model="password"
                placeholder="Enter your password"
            />
            <span class="toggle-password" @click="showPassword = !showPassword">
              {{ showPassword ? '🙈' : '👁️' }}
            </span>
          </div>
        </div>

        <button type="submit" class="submit-button">Login</button>

        <p v-if="error" class="error-msg">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter, useRoute } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref(null)
const showPassword = ref(false)
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const submitLogin = async () => {
  try {
    await auth.logIn({ email: email.value, password: password.value })
    const redirect = route.query.redirect || {name : 'home'}
    router.push(redirect)
  } catch (e) {
    error.value = e.message
  }
}
</script>

<style scoped>
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
}

.login-card {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 420px;
  padding: 2rem;
  color: #fff;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.title {
  text-align: center;
  font-size: 1.8rem;
  font-weight: 600;
  color: #ffffffee;
  margin-bottom: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

label {
  font-size: 0.95rem;
  margin-bottom: 0.4rem;
  color: #ffffffcc;
}

input {
  padding: 0.7rem 1rem;
  border: none;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 1rem;
  backdrop-filter: blur(6px);
  transition: 0.3s ease;
}

input::placeholder {
  color: #dddddd;
}

input:focus {
  background: rgba(255, 255, 255, 0.2);
  outline: none;
  box-shadow: 0 0 0 2px #4fc3f7;
}

.password-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.password-wrapper input {
  width: 100%;
  padding-right: 2.5rem;
}

.toggle-password {
  position: absolute;
  right: 1rem;
  cursor: pointer;
  font-size: 1rem;
  color: #ffffffb3;
  user-select: none;
}

.submit-button {
  background-color: #4fc3f7;
  color: white;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.submit-button:hover {
  background-color: #29b6f6;
}

.error-msg {
  color: #ff6b6b;
  text-align: center;
  margin-top: 0.5rem;
  font-size: 0.95rem;
}

.login-wrapper {
  background-image: url('https://www.pixelstalk.net/wp-content/uploads/2016/06/HD-Wallpapers-Nature-Images.jpg');
}
</style>

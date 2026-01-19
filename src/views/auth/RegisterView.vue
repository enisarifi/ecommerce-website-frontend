<template>
  <div class="login-wrapper">
    <div class="login-card">
      <form @submit.prevent="submitRegister" class="form">
        <h2 class="title">Create Account</h2>

        <div class="form-group">
          <label for="name">Full Name</label>
          <input id="name" v-model="name" type="text" placeholder="Your full name" />
          <p v-if="errors.name" class="error-msg">{{ errors.name }}</p>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" placeholder="you@example.com" />
          <p v-if="errors.email" class="error-msg">{{ errors.email }}</p>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <div class="password-wrapper">
            <input
                :type="showPassword ? 'text' : 'password'"
                id="password"
                v-model="password"
                placeholder="At least 6 characters"
            />
            <span class="toggle-password" @click="showPassword = !showPassword">
              {{ showPassword ? '🙈' : '👁️' }}
            </span>
          </div>
          <p v-if="errors.password" class="error-msg">{{ errors.password }}</p>
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <div class="password-wrapper">
            <input
                :type="showConfirmPassword ? 'text' : 'password'"
                id="confirmPassword"
                v-model="confirmPassword"
                placeholder="Re-enter your password"
            />
            <span class="toggle-password" @click="showConfirmPassword = !showConfirmPassword">
              {{ showConfirmPassword ? '🙈' : '👁️' }}
            </span>
          </div>
          <p v-if="errors.confirmPassword" class="error-msg">{{ errors.confirmPassword }}</p>
        </div>

        <button type="submit" class="submit-button">Register</button>

        <p v-if="generalError" class="error-msg">{{ generalError }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const generalError = ref(null)
const errors = ref({})
const router = useRouter()
const auth = useAuthStore()

const validateForm = () => {
  errors.value = {}
  let isValid = true

  if (!name.value.trim()) {
    errors.value.name = 'Name is required'
    isValid = false
  } else if (name.value.trim().length < 2 || name.value.trim().length > 50) {
    errors.value.name = 'Name must be 2-50 characters'
    isValid = false
  }

  if (!email.value.trim()) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    errors.value.email = 'Invalid email format'
    isValid = false
  }

  if (!password.value) {
    errors.value.password = 'Password is required'
    isValid = false
  } else if (password.value.length < 6) {
    errors.value.password = 'Password must be at least 6 characters'
    isValid = false
  }

  if (password.value !== confirmPassword.value) {
    errors.value.confirmPassword = 'Passwords do not match'
    isValid = false
  }

  return isValid
}

const submitRegister = async () => {
  generalError.value = null

  if (!validateForm()) return

  try {
    await auth.register({
      name: name.value,
      email: email.value,
      password: password.value
    })
    router.push({ name: 'home' })
  } catch (e) {
    generalError.value = e.message || 'Registration failed. Please try again.'
  }
}
</script>

<style scoped>
/* Reuse the same styles as login */
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
  //background-image: url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjStS_8E0EjFPkUmCuOHBnr8o2C2jiX-D8_Q&s');
  background-size: cover;
  background-position: center;
  min-height: 100vh;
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
  margin-top: 0.5rem;
}

.submit-button:hover {
  background-color: #29b6f6;
}

.error-msg {
  color: #ff6b6b;
  font-size: 0.85rem;
  margin-top: 0.3rem;
}

</style>
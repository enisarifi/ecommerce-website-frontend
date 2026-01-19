    import { defineStore } from "pinia";
    import { computed, ref } from "vue";
    import client from "@/heplers/client.js";
    import { jwtDecode } from "jwt-decode";
    import router from "@/router/index.js";

    export const useAuthStore =
        defineStore('auth', () => {
            const token = ref(localStorage.getItem('token') || null)

            const logIn = async (user) => {
                const response = await client.post('auth/login', user)

                if (response.data) {
                    token.value = response.data.token
                    localStorage.setItem('token', token.value)
                }
            }

            const logOut = () => {
                token.value = null
                localStorage.removeItem('token')

                router.replace({ name: 'login' })
            }

            const register = async (userData) => {
                const response = await client.post('auth/register', {
                    name: userData.name,
                    email: userData.email,
                    password: userData.password
                })

                if (response.data) {
                    token.value = response.data.token
                    localStorage.setItem('token', token.value)
                    return true
                }
                return false
            }

            const isLoggedIn = computed(() => token.value !== null)

            const loggedInUser = computed(() => {
                return token.value ? jwtDecode(token.value) : null
            })

            return {
                logIn,
                logOut,
                register,
                isLoggedIn,
                loggedInUser
            }
        });

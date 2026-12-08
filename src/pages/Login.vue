<script setup>
import { useAuthStore } from '@/stores/auth';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

    const authStore = useAuthStore()
    const router = useRouter()

    const username = ref('')
    const password = ref('')
    const error = ref('')

    const handleLogin = ()=>{
        const done = authStore.login(username.value, password.value)

        if(done){
            router.push('/admin')
        }else{
            error.value = 'Incorrect Username or Password'
        }
    }
</script>

<template>
    <section class="max-w-sm mx-auto px-4 py-20">
        <h1 class="text-3xl font-bold text-center mb-8">Admin Login</h1>

        <form @submit.prevent="handleLogin" class="bg-white p-6 rounded-xl shadow space-y-4">
            <input type="text" placeholder="Username" v-model="username" 
            class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400" />

            <input type="text" placeholder="password" v-model="password" 
            class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400" />

            <button type="submit" class="w-full bg-yellow-400 text-gray-900 font-semibold py-2 rounded-lg hover:bg-yellow-300 transition">
                Login
            </button>

            <p v-if="error" class="text-red-500 text-center">{{ error }}</p>
        </form>

          <p class="text-center text-sm text-gray-400 mt-4">
            Demo: admin / admin123
        </p>
    </section>
</template>
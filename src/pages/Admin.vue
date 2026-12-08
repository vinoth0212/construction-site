<script setup>
import { useAuthStore } from '@/stores/auth';
import { useMessagesStore } from '@/stores/messages';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

    const messagesStore = useMessagesStore()
    const authStore = useAuthStore()
    const router = useRouter()

    onMounted(()=>{
        messagesStore.fetchMessages()
    })

    const handleDelete = (id)=>{
        if (confirm('Are you sure to delete this message?')) {
            messagesStore.deleteMessages(id)
        }
    }

    const handleLogout = ()=>{
        authStore.logout()
        router.push('/login')
    }
</script>

<template>
    <section class="max-w-4xl mx-auto px-4 py-12">
        <h1 class="text-3xl font-bold mb-2">Admin Dashboard</h1>

        <button @click="handleLogout"
       class="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition">
            Logout
        </button>

        <p class="text-gray-500 mb-8">
            Total messages: {{ messagesStore.messages.length }}
        </p>

        <p v-if="messagesStore.loading" class="text-center">Loading...</p>
        <p v-else-if="messagesStore.error" class="text-center text-red-500">
            {{ messagesStore.error }}
        </p>
        <p v-else-if="messagesStore.messages.length === 0" class="text-center text-gray-500">
            Messages is Empty
        </p>

        <div v-else class="space-y-4">
            <div v-for="msg in messagesStore.messages" :key="msg.id" class="bg-white rounded-xl shadow p-5 flex justify-between items-start gap-4">
                <div>
                    <h3 class="font-semibold">{{ msg.name }}</h3>
                    <p class="text-sm text-gray-500 mb-2">{{ msg.email }}</p>
                    <p class="text-gray-700">{{ msg.message }}</p>
                </div>

                <button @click="handleDelete(msg.id)" class="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-lg transition">
                    Delete
                </button>

            </div>
        </div>
    </section>
</template>
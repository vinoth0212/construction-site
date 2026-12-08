<script setup>
import api from '@/services/api';
import { reactive, ref } from 'vue';

    const form = reactive({
        name:'',
        email:'',
        message:''
    })

    const success = ref(false)
    const error = ref('')

    const submitForm = async()=>{
        success.value = false
        error.value = ''

        if(!form.name || !form.email || !form.message){
            error.value = 'Please fill all fields'
            return
        }

        try{
            await api.post('/messages', {...form})
            success.value = true
            form.name = '',
            form.email = '',
            form.message = ''
        }catch(err){
            error.value = 'Message not Sent. Try Again'
            console.log(err)
        }
    }
</script>

<template>
    <section class="max-w-xl mx-auto px-4 py-16">
        <h1 class="text-3xl font-bold text-center mb-8">Contact Us</h1>

        <form @submit.prevent="submitForm" class="bg-white p-6 rounded-xl shadow space-y-4">
            <input type="text" placeholder="Your Name" v-model="form.name" 
            class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"/>

            <input type="email" placeholder="Your Email" v-model="form.email" 
            class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"/>

            <textarea placeholder="Your Message" v-model="form.message" rows="3"
            class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"></textarea>

            <button type="submit" class="w-full bg-yellow-400 text-gray-900 font-semibold py-2 rounded-lg hover:bg-yellow-300 transition">
                Send Message
            </button>

            <p v-if="success" class="text-green-600 text-center">Message sent successfully!</p>

            <p v-if="error" class="text-red-500 text-center">{{ error }}</p>
        </form>
    </section>
</template>


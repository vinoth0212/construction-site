<script setup>
import ServiceCard from '@/components/ServiceCard.vue';
import { useServicesStore } from '@/stores/services';
import { onMounted } from 'vue';

    const servicesStore = useServicesStore()

    onMounted(()=>{
        servicesStore.fetchServices()
    })
</script>

<template>
    <section class="bg-gray-900 text-white py-24 px-4 text-center">
        <h1 class="text-6xl font-bold mb-4">
            We Build Your <span class="text-yellow-400">Dream</span>
        </h1>

        <p class="text-lg text-gray-300 mb-8">Quality construction. On time. Within budget.</p>

        <RouterLink to="/contact" class="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300 transition">
            Get a Free Quote
        </RouterLink>
    </section>

    <section class="max-w-6xl mx-auto px-4 py-16">
        <h2 class="text-3xl font-bold text-center mb-10">Our Services</h2>

        <p v-if="servicesStore.loading" class="text-center">Loading...</p>

        <p v-else-if="servicesStore.error" class="text-center text-red-500">
            {{ servicesStore.error }}
        </p>

        <div v-else class="grid grid-cols-4 gap-6">

            <ServiceCard v-for="service in servicesStore.services" :key="service.id" :service="service"/>

        </div>
    </section>
</template>


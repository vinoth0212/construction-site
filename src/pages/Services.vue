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
    <section class="max-w-6xl mx-auto px-4 py-16">
        <h1 class="text-3xl font-bold text-center mb-10">What We Do</h1>

        <p v-if="servicesStore.loading" class="text-center">Loading...</p>

        <p v-else-if="servicesStore.error" class="text-center text-red-500">
            {{ servicesStore.error }}
        </p>

        <div class="grid grid-cols-3 gap-6">

            <ServiceCard v-for="service in servicesStore.services" :key="service.id" :service="service"/>

        </div>
    </section>
</template>


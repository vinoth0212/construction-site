<script setup>
    defineProps({
        service:Object
    })
</script>

<template>
    <div class="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
        <p class="text-4xl mb-3">{{ service.icon }}</p>

        <p class="text-xl font-semibold mb-2">{{ service.title }}</p>

        <p class="text-gray-600">{{ service.description }}</p>
    </div>
</template>
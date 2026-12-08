<script setup>
import { MapPin } from 'lucide-vue-next';

    defineProps({
        project:Object
    })
</script>

<template>
  <RouterLink :to="`/projects/${project.id}`" class="block bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
    <img :src="project.image" :alt="project.name" class="w-full h-48 object-cover" />

    <div class="p-4">
      <h3 class="text-lg font-semibold">{{ project.name }}</h3>
      <p class="text-gray-500"><MapPin /> {{ project.location }}</p>
      <p class="text-yellow-600 text-sm mt-2">View Details</p>
    </div>

  </RouterLink>
</template>
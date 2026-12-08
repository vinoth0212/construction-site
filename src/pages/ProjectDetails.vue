<script setup>
import { useProjectsStore } from '@/stores/projects';
import { MapPin } from 'lucide-vue-next';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

    const projectsStore = useProjectsStore()
    const route = useRoute()

    onMounted(()=>{
        projectsStore.fetchProjectbyID(route.params.id)
    })
</script>

<template>
    <section class="max-w-4xl mx-auto px-4 py-12">
        <RouterLink to="/projects" class="text-yellow-600 hover:underline">Back to Projects</RouterLink>

          <p v-if="projectsStore.loading" class="text-center mt-10">Loading...</p>

         <p v-else-if="projectsStore.error" class="text-center text-red-500 mt-10">
            {{ projectsStore.error }}
        </p>

        <div v-else-if="projectsStore.project" class="mt-6 bg-white rounded-xl shadow overflow-hidden">
            <img
            :src="projectsStore.project.image"
            :alt="projectsStore.project.name"
            class="w-full h-64 md:h-96 object-cover"/>

            <div class="p-6">
                <h1 class="text-3xl font-bold mb-2">{{ projectsStore.project.name }}</h1>
                <p class="text-gray-500 mb-4"><MapPin /> {{ projectsStore.project.location }}</p>
                <p class="text-gray-700 mb-6">{{ projectsStore.project.description }}</p>

                <div class="grid grid-cols-1 text-center gap-4">
                     <div class="bg-gray-100 rounded-lg p-4">
                        <p class="text-sm text-gray-500">Area</p>
                        <p class="font-semibold">{{ projectsStore.project.area }}</p>
                     </div>

                     <div class="bg-gray-100 rounded-lg p-4">
                        <p class="text-sm text-gray-500">Duration</p>
                        <p class="font-semibold">{{ projectsStore.project.duration }}</p>
                    </div>

                    <div class="bg-gray-100 rounded-lg p-4">
                        <p class="text-sm text-gray-500">Year</p>
                        <p class="font-semibold">{{ projectsStore.project.year }}</p>
                    </div>
                </div>

                <RouterLink to="/contact" class="inline-block mt-8 bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300 transition">
                    Enquire About Similar Project
                </RouterLink>
            </div>
        </div>
    </section>
</template>
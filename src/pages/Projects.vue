<script setup>
import ProjectCard from '@/components/ProjectCard.vue';
import { useProjectsStore } from '@/stores/projects';
import { computed, onMounted, ref } from 'vue';

    const projectsStore = useProjectsStore()

    const search = ref('')
    const selectLocation = ref('All')

    onMounted(()=>{
        projectsStore.fetchProjects()
    }) 

    const locations = computed(()=>{
        const all = projectsStore.projects.map((p)=>p.location)
        return ['All', ...new Set(all)]
    })

    const filteredProjects = computed(()=>{
        return projectsStore.projects.filter((p)=>{
            const matchSearch = p.name.toLowerCase().includes(search.value.toLowerCase())
            const matchLocation = selectLocation.value === 'All' || p.location === selectLocation.value
            return matchSearch && matchLocation
        })
    })

    const clearFilters  = ()=>{
        search.value = ''
        selectLocation.value = 'All'
    }
 
</script>

<template>
    <section class="max-w-6xl mx-auto px-4 py-16">
        <h1 class="text-3xl font-bold text-center mb-10">Our Projects</h1>

        <div class="flex flex-col gap-4 mb-8">
            <input type="text" placeholder="Search project name..." v-model="search" 
            class="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"/>

            <select v-model="selectLocation" class="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400">
                <option v-for="loc in locations" :key="loc" :value="loc">
                    {{ loc }}
                </option>
            </select>

            <button @click="clearFilters" class="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg transition">
                Clear
            </button>
        </div>

        <p v-if="projectsStore.loading" class="text-center">Loading...</p>

        <p v-else-if="projectsStore.error" class="text-center text-red-500">
            {{ projectsStore.error }}
        </p>

        <p v-else-if="filteredProjects.length === 0" class="text-center text-gray-500">
            No Projects Found
        </p>

        <div v-else class="grid grid-cols-3 gap-6">

            <ProjectCard v-for="project in filteredProjects" :key="project.id" :project="project"/>

        </div>
    </section>
</template>



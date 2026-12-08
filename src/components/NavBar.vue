<script setup>
    const links = [
        { name: 'Home', to: '/' },
        { name: 'Services', to: '/services' },
        { name: 'Projects', to: '/projects' },
        { name: 'Contact', to: '/contact' },
        { name: 'Admin', to:'Admin' }
    ]
</script>

<template>
    <nav class="bg-gray-900 text-white">
        <div class="max-w-6xl mx-auto p-4 flex items-center justify-between">
            <RouterLink to="/" class="text-3xl font-bold text-yellow-400">TnBuild</RouterLink>

        <div class="flex gap-6 text-lg">
            <p v-for="link in links" :key="link.name">
                <RouterLink :to="link.to"
                class="hover:text-yellow-400 transition"
                active-class="text-yellow-400 font-semibold">
                    {{ link.name }}
                </RouterLink>
            </p>
        </div>
        </div>
    </nav>
</template>